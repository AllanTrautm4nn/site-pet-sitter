import { describe, expect, it } from "vitest";
import { bookingEstimate, buildWhatsappBookingLink, buildWhatsappMessage, emptyBooking, validateBooking, type BookingData } from "@/lib/booking";
import { taxiDogFee } from "@/lib/pricing";
import { siteConfig } from "@/config/site";

const valid: BookingData = {
  ...emptyBooking,
  serviceId: "consulta-clinica",
  place: "clinica",
  tutorName: "Maria Souza",
  petName: "Thor",
  species: "cao",
  breed: "SRD",
  age: "5 anos",
  date: "2026-12-02",
  time: "08:00",
};

describe("validateBooking", () => {
  it("aceita um agendamento completo", () => {
    expect(validateBooking(valid)).toEqual({});
  });

  it("exige os campos obrigatórios", () => {
    const e = validateBooking(emptyBooking);
    expect(Object.keys(e).sort()).toEqual(["date", "petName", "serviceId", "species", "time", "tutorName"].sort());
  });

  it("raça e idade são opcionais", () => {
    expect(validateBooking({ ...valid, breed: "", age: "" })).toEqual({});
  });

  it("exige endereço apenas na consulta domiciliar", () => {
    expect(validateBooking({ ...valid, serviceId: "consulta-domiciliar" }).address).toBeTruthy();
    expect(validateBooking({ ...valid, serviceId: "consulta-domiciliar", address: "Rua das Flores, 123 - Centro" })).toEqual({});
    expect(validateBooking({ ...valid, place: "casa" }).address).toBeTruthy();
    expect(validateBooking({ ...valid, serviceId: "banho-e-tosa" }).address).toBeUndefined();
    expect(validateBooking({ ...valid, serviceId: "banho-e-tosa", taxiDog: true }).address).toBeTruthy();
  });

  it("pede a espécie quando 'outro'", () => {
    expect(validateBooking({ ...valid, species: "outro" }).speciesOther).toBeTruthy();
    expect(validateBooking({ ...valid, species: "outro", speciesOther: "Coelho" })).toEqual({});
  });

  it("ignora nomes só com espaços", () => {
    expect(validateBooking({ ...valid, tutorName: "   " }).tutorName).toBeTruthy();
  });
});

describe("mensagem do WhatsApp", () => {
  it("monta a mensagem organizada", () => {
    const msg = buildWhatsappMessage({ ...valid, notes: "Tosse há 2 dias" });
    expect(msg).toContain("Olá! Gostaria de solicitar um agendamento.");
    expect(msg).toContain("Nome: Maria Souza");
    expect(msg).toContain("Nome: Thor");
    expect(msg).toContain("Espécie: Cão");
    expect(msg).toContain("Raça: SRD");
    expect(msg).toContain("Serviço: Consulta clínica");
    expect(msg).toContain("Data: 02/12/2026 (quarta-feira, 02 de dezembro)");
    expect(msg).toContain("Horário: 08:00");
    expect(msg).toContain("Local: Na clínica");
    expect(msg).toContain("Endereço: Não se aplica");
    expect(msg).toContain("Observações: Tosse há 2 dias");
    expect(msg.trim().endsWith("Aguardo a confirmação. Obrigado!")).toBe(true);
  });

  it("inclui endereço na consulta domiciliar e espécie personalizada", () => {
    const msg = buildWhatsappMessage({
      ...valid,
      serviceId: "consulta-domiciliar",
      address: "Rua A, 10 - Centro",
      species: "outro",
      speciesOther: "Coelho",
    });
    expect(msg).toContain("Endereço: Rua A, 10 - Centro");
    expect(msg).toContain("Espécie: Coelho");
  });

  it("gera link wa.me com o número configurado e texto codificado", () => {
    const link = buildWhatsappBookingLink(valid);
    expect(link.startsWith(`https://wa.me/${siteConfig.whatsappNumber}?text=`)).toBe(true);
    const text = decodeURIComponent(link.split("?text=")[1]);
    expect(text).toBe(buildWhatsappMessage(valid));
  });
});

describe("banho e tosa", () => {
  const groom: BookingData = {
    ...valid,
    serviceId: "banho-e-tosa",
    place: "",
    size: "medio",
    groomingOptionId: "banho-tosa-higienica",
    extras: ["unhas", "ouvido"],
    taxiDog: true,
    taxiKm: "7",
    address: "Rua A, 10 - Centro",
  };

  it("exige porte e tipo", () => {
    const e = validateBooking({ ...groom, size: "", groomingOptionId: "" });
    expect(e.size).toBeTruthy();
    expect(e.groomingOptionId).toBeTruthy();
  });

  it("calcula estimativa com adicionais e Táxi Dog", () => {
    // 180 + 30 + 30 + 30 (6 a 8 km)
    expect(bookingEstimate(groom)?.total).toBe(270);
    expect(taxiDogFee(3)).toBe(10);
    expect(taxiDogFee(25)).toBe(50);
  });

  it("inclui porte, tipo, adicionais, Táxi Dog e estimativa na mensagem", () => {
    const msg = buildWhatsappMessage(groom);
    expect(msg).toContain("Porte: Médio");
    expect(msg).toContain("Tipo: Banho + hidratação + tosa higiênica");
    expect(msg).toContain("Adicionais: Corte de unhas, Limpeza de ouvido");
    expect(msg).toContain("Táxi Dog: Sim (aprox. 7 km)");
    expect(msg).toContain("Estimativa do site: R$");
  });
});
