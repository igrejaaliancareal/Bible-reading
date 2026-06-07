// Nome do Pastor/Administrador que terá o cargo de "Pastor" automaticamente
const PASTOR_NAME = "Pr. Kadut"; 

// ==========================================================================
// BANCO DE DADOS COMPLETO DE LEITURAS BÍBLICAS (data.js integrado)
// Mapeado com as exatas leituras retiradas do plano da Aliança Real
// ==========================================================================
const BIBLE_PLAN = {
  janeiro: {
    name: "Janeiro",
    description: "Restauração, Criação e Libertação (Gênesis & Êxodo)",
    days: [
      { day: 1, reading: "Gn 1-3" },
      { day: 2, reading: "Gn 4-6" },
      { day: 3, reading: "Gn 7-9" },
      { day: 4, reading: "Gn 10-12" },
      { day: 5, reading: "Gn 13-16" },
      { day: 6, reading: "Gn 17-19" },
      { day: 7, reading: "Gn 20-22" },
      { day: 8, reading: "Gn 23-24" },
      { day: 9, reading: "Gn 25-27" },
      { day: 10, reading: "Gn 28-30" },
      { day: 11, reading: "Gn 31-32" },
      { day: 12, reading: "Gn 33-35" },
      { day: 13, reading: "Gn 36-37" },
      { day: 14, reading: "Gn 38-40" },
      { day: 15, reading: "Gn 41-42" },
      { day: 16, reading: "Gn 43-45" },
      { day: 17, reading: "Gn 46-47" },
      { day: 18, reading: "Gn 48-50" },
      { day: 19, reading: "Ex 1-4" },
      { day: 20, reading: "Ex 5-7" },
      { day: 21, reading: "Ex 8-10" },
      { day: 22, reading: "Ex 11-13" },
      { day: 23, reading: "Ex 14-16" },
      { day: 24, reading: "Ex 17-20" },
      { day: 25, reading: "Ex 21-23" },
      { day: 26, reading: "Ex 24-26" },
      { day: 27, reading: "Ex 27-29" },
      { day: 28, reading: "Ex 30-32" },
      { day: 29, reading: "Ex 33-35" },
      { day: 30, reading: "Ex 35-38" },
      { day: 31, reading: "Ex 39-40" }
    ]
  },
  fevereiro: {
    name: "Fevereiro",
    description: "Leis, Acampamento e Alianças (Levítico, Números & Deuteronômio)",
    days: [
      { day: 1, reading: "Lv 1-4" },
      { day: 2, reading: "Lv 5-7" },
      { day: 3, reading: "Lv 8-10" },
      { day: 4, reading: "Lv 11-13" },
      { day: 5, reading: "Lv 14-15" },
      { day: 6, reading: "Lv 16-18" },
      { day: 7, reading: "Lv 19-21" },
      { day: 8, reading: "Lv 22-23" },
      { day: 9, reading: "Lv 24-25" },
      { day: 10, reading: "Lv 26-27" },
      { day: 11, reading: "Nm 1-2" },
      { day: 12, reading: "Nm 3-4" },
      { day: 13, reading: "Nm 5-7" },
      { day: 14, reading: "Nm 8-10" },
      { day: 15, reading: "Nm 11-13" },
      { day: 16, reading: "Nm 14-15" },
      { day: 17, reading: "Nm 16-18" },
      { day: 18, reading: "Nm 19-21" },
      { day: 19, reading: "Nm 22-24" },
      { day: 20, reading: "Nm 25-26" },
      { day: 21, reading: "Nm 27-29" },
      { day: 22, reading: "Nm 30-32" },
      { day: 23, reading: "Nm 33-34" },
      { day: 24, reading: "Nm 35-36" },
      { day: 25, reading: "Dt 1-2" },
      { day: 26, reading: "Dt 3-4" },
      { day: 27, reading: "Dt 5-7" },
      { day: 28, reading: "Dt 8-11" },
      { day: 29, reading: "Dt 12-14" }
    ]
  },
  marco: {
    name: "Março",
    description: "Conquista, Juízes e os Primeiros Reis (Deuteronômio a 1 Samuel)",
    days: [
      { day: 1, reading: "Dt 15-18" },
      { day: 2, reading: "Dt 19-22" },
      { day: 3, reading: "Dt 23-26" },
      { day: 4, reading: "Dt 27-28" },
      { day: 5, reading: "Dt 29-31" },
      { day: 6, reading: "Dt 32-34" },
      { day: 7, reading: "Js 1-4" },
      { day: 8, reading: "Js 5-8" },
      { day: 9, reading: "Js 9-11" },
      { day: 10, reading: "Js 12-14" },
      { day: 11, reading: "Js 15-16" },
      { day: 12, reading: "Js 17-19" },
      { day: 13, reading: "Js 20-22" },
      { day: 14, reading: "Js 23-24" },
      { day: 15, reading: "Jz 1-3" },
      { day: 16, reading: "Jz 4-6" },
      { day: 17, reading: "Jz 7-9" },
      { day: 18, reading: "Jz 10-12" },
      { day: 19, reading: "Jz 13-16" },
      { day: 20, reading: "Jz 17-19" },
      { day: 21, reading: "Jz 20-21" },
      { day: 22, reading: "Rt 1-4" },
      { day: 23, reading: "1Sm 1-3" },
      { day: 24, reading: "1Sm 4-7" },
      { day: 25, reading: "1Sm 8-10" },
      { day: 26, reading: "1Sm 11-14" },
      { day: 27, reading: "1Sm 15-17" },
      { day: 28, reading: "1Sm 18-20" },
      { day: 29, reading: "1Sm 21-24" },
      { day: 30, reading: "1Sm 25-27" },
      { day: 31, reading: "1Sm 28-31" }
    ]
  },
  abril: {
    name: "Abril",
    description: "Reino Unificado, Divisão e Crônicas (2 Samuel a 1 Crônicas)",
    days: [
      { day: 1, reading: "2Sm 1-3" },
      { day: 2, reading: "2Sm 4-7" },
      { day: 3, reading: "2Sm 8-11" },
      { day: 4, reading: "2Sm 12-14" },
      { day: 5, reading: "2Sm 15-17" },
      { day: 6, reading: "2Sm 18-19" },
      { day: 7, reading: "2Sm 20-22" },
      { day: 8, reading: "2Sm 23-24" },
      { day: 9, reading: "1Re 1-2" },
      { day: 10, reading: "1Re 3-5" },
      { day: 11, reading: "1Re 6-7" },
      { day: 12, reading: "1Re 8-9" },
      { day: 13, reading: "1Re 10-11" },
      { day: 14, reading: "1Re 12-14" },
      { day: 15, reading: "1Re 15-17" },
      { day: 16, reading: "1Re 18-20" },
      { day: 17, reading: "1Re 21-22" },
      { day: 18, reading: "2Re 1-4" },
      { day: 19, reading: "2Re 5-7" },
      { day: 20, reading: "2Re 8-10" },
      { day: 21, reading: "2Re 11-14" },
      { day: 22, reading: "2Re 15-17" },
      { day: 23, reading: "2Re 18-19" },
      { day: 24, reading: "2Re 20-23" },
      { day: 25, reading: "2Re 24-25" },
      { day: 26, reading: "1Cr 1-2" },
      { day: 27, reading: "1Cr 3-5" },
      { day: 28, reading: "1Cr 6" },
      { day: 29, reading: "1Cr 7-8" },
      { day: 30, reading: "1Cr 9-11" }
    ]
  },
  maio: {
    name: "Maio",
    description: "Reino Restaurado, Muros Reerguidos e Clamor (1 Crônicas a Jó)",
    days: [
      { day: 1, reading: "1Cr 12-15" },
      { day: 2, reading: "1Cr 16-18" },
      { day: 3, reading: "1Cr 19-22" },
      { day: 4, reading: "1Cr 23-25" },
      { day: 5, reading: "1Cr 26-29" },
      { day: 6, reading: "2Cr 1-4" },
      { day: 7, reading: "2Cr 5-7" },
      { day: 8, reading: "2Cr 8-11" },
      { day: 9, reading: "2Cr 12-15" },
      { day: 10, reading: "2Cr 16-19" },
      { day: 11, reading: "2Cr 20-23" },
      { day: 12, reading: "2Cr 24-26" },
      { day: 13, reading: "2Cr 27-29" },
      { day: 14, reading: "2Cr 30-32" },
      { day: 15, reading: "2Cr 33-36" },
      { day: 16, reading: "Ed 1-2" },
      { day: 17, reading: "Ed 3-6" },
      { day: 18, reading: "Ed 7-10" },
      { day: 19, reading: "Ne 1-4" },
      { day: 20, reading: "Ne 5-7" },
      { day: 21, reading: "Ne 8-10" },
      { day: 22, reading: "Ne 11-13" },
      { day: 23, reading: "Et 1-4" },
      { day: 24, reading: "Et 5-10" },
      { day: 25, reading: "Jó 1-2" },
      { day: 26, reading: "Jó 3-5" },
      { day: 27, reading: "Jó 6-8" },
      { day: 28, reading: "Jó 9-10" },
      { day: 29, reading: "Jó 12-15" },
      { day: 30, reading: "Jó 16-20" },
      { day: 31, reading: "Jó 21-25" }
    ]
  },
  junho: {
    name: "Junho",
    description: "Sabedoria no Deserto e Cântico dos Salmos (Jó a Salmos)",
    days: [
      { day: 1, reading: "Jó 26-28" },
      { day: 2, reading: "Jó 29-31" },
      { day: 3, reading: "Jó 32-34" },
      { day: 4, reading: "Jó 35-37" },
      { day: 5, reading: "Jó 38-40" },
      { day: 6, reading: "Jó 41-42" },
      { day: 7, reading: "Sl 1-7" },
      { day: 8, reading: "Sl 8-14" },
      { day: 9, reading: "Sl 15-18" },
      { day: 10, reading: "Sl 19-23" },
      { day: 11, reading: "Sl 24-29" },
      { day: 12, reading: "Sl 30-34" },
      { day: 13, reading: "Sl 35-37" },
      { day: 14, reading: "Sl 38-42" },
      { day: 15, reading: "Sl 43-48" },
      { day: 16, reading: "Sl 49-53" },
      { day: 17, reading: "Sl 54-59" },
      { day: 18, reading: "Sl 60-66" },
      { day: 19, reading: "Sl 67-69" },
      { day: 20, reading: "Sl 70-73" },
      { day: 21, reading: "Sl 74-78" },
      { day: 22, reading: "Sl 79-83" },
      { day: 23, reading: "Sl 84-89" },
      { day: 24, reading: "Sl 90-94" },
      { day: 25, reading: "Sl 95-102" },
      { day: 26, reading: "Sl 103-105" },
      { day: 27, reading: "Sl 106-107" },
      { day: 28, reading: "Sl 108-113" },
      { day: 29, reading: "Sl 114-118" },
      { day: 30, reading: "Sl 119" }
    ]
  },
  julho: {
    name: "Julho",
    description: "Luz nos Salmos, Sabedoria e a Glória do Rei (Salmos a Isaías)",
    days: [
      { day: 1, reading: "Sl 120-130" },
      { day: 2, reading: "Sl 131-136" },
      { day: 3, reading: "Sl 137-143" },
      { day: 4, reading: "Sl 144-148" },
      { day: 5, reading: "Sl 149-150" },
      { day: 6, reading: "Pv 1-3" },
      { day: 7, reading: "Pv 4-6" },
      { day: 8, reading: "Pv 7-9" },
      { day: 9, reading: "Pv 10-12" },
      { day: 10, reading: "Pv 13-15" },
      { day: 11, reading: "Pv 16-18" },
      { day: 12, reading: "Pv 19-21" },
      { day: 13, reading: "Pv 22-24" },
      { day: 14, reading: "Pv 25-27" },
      { day: 15, reading: "Pv 28-31" },
      { day: 16, reading: "Ec 1-4" },
      { day: 17, reading: "Ec 5-8" },
      { day: 18, reading: "Ec 9-12" },
      { day: 19, reading: "Ct 1-5" },
      { day: 20, reading: "Ct 6-8" },
      { day: 21, reading: "Is 1-3" },
      { day: 22, reading: "Is 4-7" },
      { day: 23, reading: "Is 8-10" },
      { day: 24, reading: "Is 11-14" },
      { day: 25, reading: "Is 15-20" },
      { day: 26, reading: "Is 21-24" },
      { day: 27, reading: "Is 25-28" },
      { day: 28, reading: "Is 29-32" },
      { day: 29, reading: "Is 33-36" },
      { day: 30, reading: "Is 37-40" },
      { day: 31, reading: "Is 41-43" }
    ]
  },
  agosto: {
    name: "Agosto",
    description: "Profecias, Lamentações e Visão do Templo (Isaías a Ezequiel)",
    days: [
      { day: 1, reading: "Is 44-47" },
      { day: 2, reading: "Is 48-51" },
      { day: 3, reading: "Is 52-57" },
      { day: 4, reading: "Is 58-62" },
      { day: 5, reading: "Is 63-66" },
      { day: 6, reading: "Jr 1-3" },
      { day: 7, reading: "Jr 4-6" },
      { day: 8, reading: "Jr 7-9" },
      { day: 9, reading: "Jr 10-13" },
      { day: 10, reading: "Jr 14-17" },
      { day: 11, reading: "Jr 18-22" },
      { day: 12, reading: "Jr 23-25" },
      { day: 13, reading: "Jr 26-29" },
      { day: 14, reading: "Jr 30-32" },
      { day: 15, reading: "Jr 33-36" },
      { day: 16, reading: "Jr 37-40" },
      { day: 17, reading: "Jr 41-44" },
      { day: 18, reading: "Jr 45-48" },
      { day: 19, reading: "Jr 49-50" },
      { day: 20, reading: "Jr 51-52" },
      { day: 21, reading: "Lm 1-3" },
      { day: 22, reading: "Lm 4-5" },
      { day: 23, reading: "Ez 1-4" },
      { day: 24, reading: "Ez 5-8" },
      { day: 25, reading: "Ez 9-12" },
      { day: 26, reading: "Ez 13-16" },
      { day: 27, reading: "Ez 17-20" },
      { day: 28, reading: "Ez 21-23" },
      { day: 29, reading: "Ez 24-27" },
      { day: 30, reading: "Ez 28-30" },
      { day: 31, reading: "Ez 31-33" }
    ]
  },
  setembro: {
    name: "Setembro",
    description: "Cova de Leões, Pequenos Profetas e as Boas Novas (Ezequiel a Mateus)",
    days: [
      { day: 1, reading: "Ez 34-36" },
      { day: 2, reading: "Ez 37-39" },
      { day: 3, reading: "Ez 40-42" },
      { day: 4, reading: "Ez 43-45" },
      { day: 5, reading: "Ez 46-48" },
      { day: 6, reading: "Dn 1-3" },
      { day: 7, reading: "Dn 4-6" },
      { day: 8, reading: "Dn 7-9" },
      { day: 9, reading: "Dn 10-12" },
      { day: 10, reading: "Os 1-5" },
      { day: 11, reading: "Os 6-10" },
      { day: 12, reading: "Os 11-14" },
      { day: 13, reading: "Jl 1-3" },
      { day: 14, reading: "Am 1-5" },
      { day: 15, reading: "Am 6-9" },
      { day: 16, reading: "Ob 1" },
      { day: 17, reading: "Jn 1-4" },
      { day: 18, reading: "Mq 1-7" },
      { day: 19, reading: "Na 1-3" },
      { day: 20, reading: "Hc 1-3" },
      { day: 21, reading: "Sf 1-3" },
      { day: 22, reading: "Ag 1-2" },
      { day: 23, reading: "Zc 1-6" },
      { day: 24, reading: "Zc 7-11" },
      { day: 25, reading: "Zc 12-14" },
      { day: 26, reading: "Ml 1-4" },
      { day: 27, reading: "Mt 1-4" },
      { day: 28, reading: "Mt 5-6" },
      { day: 29, reading: "Mt 7-9" },
      { day: 30, reading: "Mt 10-11" }
    ]
  },
  outubro: {
    name: "Outubro",
    description: "O Messias, Parábolas e o Evangelho de Luz (Mateus a João)",
    days: [
      { day: 1, reading: "Mt 12-13" },
      { day: 2, reading: "Mt 14-15" },
      { day: 3, reading: "Mt 16-18" },
      { day: 4, reading: "Mt 19-21" },
      { day: 5, reading: "Mt 22-23" },
      { day: 6, reading: "Mt 24-25" },
      { day: 7, reading: "Mt 26" },
      { day: 8, reading: "Mt 27-28" },
      { day: 9, reading: "Mc 1-2" },
      { day: 10, reading: "Mc 3-4" },
      { day: 11, reading: "Mc 5-6" },
      { day: 12, reading: "Mc 7-8" },
      { day: 13, reading: "Mc 9-10" },
      { day: 14, reading: "Mc 11-12" },
      { day: 15, reading: "Mc 13-14" },
      { day: 16, reading: "Mc 15-16" },
      { day: 17, reading: "Lc 1" },
      { day: 18, reading: "Lc 2-3" },
      { day: 19, reading: "Lc 4-5" },
      { day: 20, reading: "Lc 6-7" },
      { day: 21, reading: "Lc 8-9" },
      { day: 22, reading: "Lc 10-11" },
      { day: 23, reading: "Lc 12-13" },
      { day: 24, reading: "Lc 14-16" },
      { day: 25, reading: "Lc 17-18" },
      { day: 26, reading: "Lc 19-20" },
      { day: 27, reading: "Lc 21-22" },
      { day: 28, reading: "Lc 23-24" },
      { day: 29, reading: "Jo 1-2" },
      { day: 30, reading: "Jo 3-4" },
      { day: 31, reading: "Jo 5-6" }
    ]
  },
  novembro: {
    name: "Novembro",
    description: "A Igreja Primitiva, Fé e Cartas Teológicas (João a 2 Coríntios)",
    days: [
      { day: 1, reading: "Jo 7-8" },
      { day: 2, reading: "Jo 9-10" },
      { day: 3, reading: "Jo 11-12" },
      { day: 4, reading: "Jo 13-15" },
      { day: 5, reading: "Jo 16-18" },
      { day: 6, reading: "Jo 19-21" },
      { day: 7, reading: "At 1-2" },
      { day: 8, reading: "At 3-5" },
      { day: 9, reading: "At 6-7" },
      { day: 10, reading: "At 8-9" },
      { day: 11, reading: "At 10-11" },
      { day: 12, reading: "At 12-13" },
      { day: 13, reading: "At 14-16" },
      { day: 14, reading: "At 17-19" },
      { day: 15, reading: "At 20-21" },
      { day: 16, reading: "At 22-24" },
      { day: 17, reading: "At 25-28" },
      { day: 18, reading: "Rm 1-3" },
      { day: 19, reading: "Rm 4-7" },
      { day: 20, reading: "Rm 8-9" },
      { day: 21, reading: "Rm 10-12" },
      { day: 22, reading: "Rm 13-16" },
      { day: 23, reading: "1Co 1-4" },
      { day: 24, reading: "1Co 5-7" },
      { day: 25, reading: "1Co 8-10" },
      { day: 26, reading: "1Co 11-13" },
      { day: 27, reading: "1Co 14-16" },
      { day: 28, reading: "2Co 1-4" },
      { day: 29, reading: "2Co 5-8" },
      { day: 30, reading: "2Co 9-13" }
    ]
  },
  dezembro: {
    name: "Dezembro",
    description: "Graça Consumada, Epístolas Finais e Revelação (Gálatas a Apocalipse)",
    days: [
      { day: 1, reading: "Gl 1-3" },
      { day: 2, reading: "Gl 4-6" },
      { day: 3, reading: "Ef 1-4" },
      { day: 4, reading: "Ef 5-6" },
      { day: 5, reading: "Fp 1-4" },
      { day: 6, reading: "Cl 1-4" },
      { day: 7, reading: "1Ts 1-5" },
      { day: 8, reading: "2Ts 1-3" },
      { day: 9, reading: "1Tm 1-6" },
      { day: 10, reading: "2Tm 1-4" },
      { day: 11, reading: "Tt 1-3" },
      { day: 12, reading: "Fm 1" },
      { day: 13, reading: "Hb 1-5" },
      { day: 14, reading: "Hb 6-9" },
      { day: 15, reading: "Hb 10-11" },
      { day: 16, reading: "Hb 12-13" },
      { day: 17, reading: "Tg 1-5" },
      { day: 18, reading: "1Pe 1-3" },
      { day: 19, reading: "1Pe 4-5" },
      { day: 20, reading: "2Pe 1-3" },
      { day: 21, reading: "1Jo 1-5" },
      { day: 22, reading: "2Jo 1" },
      { day: 23, reading: "3Jo 1" },
      { day: 24, reading: "Jd 1" },
      { day: 25, reading: "Ap 1-4" },
      { day: 26, reading: "Ap 5-9" },
      { day: 27, reading: "Ap 10-14" },
      { day: 28, reading: "Ap 15-19" },
      { day: 29, reading: "Ap 20-22" },
      { day: 30, reading: "Livre (Comemoração)" },
      { day: 31, reading: "Livre (Festa de Encerramento)" }
    ]
  }
};

// Mapeamento de dia absoluto de início para contagem contínua de 1 a 366
const MONTH_START_DAYS = {
  janeiro: 1,
  fevereiro: 32,
  marco: 61,
  abril: 92,
  maio: 122,
  junho: 153,
  julho: 183,
  agosto: 214,
  setembro: 245,
  outubro: 275,
  novembro: 306,
  dezembro: 336
};

// ==========================================================================
// MOTOR DE ÁUDIO WEB AUDIO API (Sintetizador simplificado)
// ==========================================================================
class AudioEngine {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(freq, type, duration, delay = 0, volume = 0.1) {
    try {
      this.init();
      const time = this.ctx.currentTime + delay;
      
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, time);
      
      gainNode.gain.setValueAtTime(0, time);
      gainNode.gain.linearRampToValueAtTime(volume, time + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, time + duration);
      
      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);
      
      osc.start(time);
      osc.stop(time + duration);
    } catch (e) {
      console.warn("Áudio não pôde iniciar.");
    }
  }

  playClick() {
    this.playTone(250, 'triangle', 0.08, 0, 0.08);
    this.playTone(450, 'sine', 0.05, 0.02, 0.04);
  }

  playSuccess() {
    const vol = 0.07;
    const dur = 0.15;
    this.playTone(523.25, 'sine', dur, 0, vol);
    this.playTone(659.25, 'sine', dur, 0.06, vol);
    this.playTone(783.99, 'sine', dur, 0.12, vol);
    this.playTone(1046.50, 'sine', 0.35, 0.18, vol);
  }

  playLevelUp() {
    const vol = 0.06;
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      this.playTone(freq, 'sine', 0.25, idx * 0.08, vol);
    });
    const finalDelay = notes.length * 0.08;
    this.playTone(523.25, 'sine', 0.8, finalDelay, vol);
    this.playTone(659.25, 'sine', 0.8, finalDelay, vol);
    this.playTone(783.99, 'sine', 0.8, finalDelay, vol);
    this.playTone(1046.50, 'sine', 0.8, finalDelay, vol * 0.7);
  }
}

const sfx = new AudioEngine();

// ==========================================================================
// ESTADO DO APLICATIVO (PERSISTIDO COM LOCALSTORAGE)
// ==========================================================================
let state = {
  streak: 0,
  completedDays: [], // Lista de dias absolutos finalizados (1 a 366)
  lastReadDate: null, // "AAAA-MM-DD"
  username: "Guerreiro da Fé",
  role: "Membro da Igreja Aliança Real",
  morningReadCount: 0, // Leituras feitas antes das 08h
  nightReadCount: 0    // Leituras feitas após as 22h
};

function loadState() {
  const saved = localStorage.getItem('alianca_real_leitura_state_v2');
  if (saved) {
    try {
      state = { ...state, ...JSON.parse(saved) };
      if (!state.completedDays) state.completedDays = [];
      
      // Auto-determina cargo pastoral com base no nome
      state.role = (state.username.trim() === PASTOR_NAME) ? "Pastor da Igreja Aliança Real" : "Membro da Igreja Aliança Real";
    } catch (e) {
      console.error("Erro ao carregar estado salvo, iniciando um novo.", e);
    }
  } else {
    saveState();
  }
}

function saveState() {
  localStorage.setItem('alianca_real_leitura_state_v2', JSON.stringify(state));
}

// ==========================================================================
// SELETORES DOM PRINCIPAIS
// ==========================================================================
const DOM = {
  streakCounts: document.querySelectorAll('.streak-count-val'),
  monthSelector: document.getElementById('month-selector'),
  unitNumber: document.getElementById('current-unit-number'),
  unitDescription: document.getElementById('unit-description'),
  progressBar: document.getElementById('unit-progress-bar'),
  progressText: document.getElementById('unit-progress-text'),
  pathContainer: document.getElementById('path-nodes-container'),
  mascotMessage: document.getElementById('mascot-message'),
  readerModal: document.getElementById('reader-modal'),
  btnCloseReader: document.getElementById('btn-close-reader'),
  btnMarkAsRead: document.getElementById('btn-mark-as-read'),
  btnExternalBible: document.getElementById('btn-external-bible'),
  readerReadingTitle: document.getElementById('reader-reading-title'),
  readerDaySubtitle: document.getElementById('reader-day-subtitle'),
  readerDevotionalQuote: document.getElementById('reader-devotional-quote'),
  readerDevotionalRef: document.getElementById('reader-devotional-reference'),
  readerCoreSummary: document.getElementById('reader-core-summary'),
  navLinks: document.querySelectorAll('.nav-link'),
  tabContents: document.querySelectorAll('.tab-content'),
  profileName: document.getElementById('profile-name'),
  profileTag: document.getElementById('profile-tag'),
  profileStreak: document.getElementById('profile-streak'),
  profileRead: document.getElementById('profile-read'),
  usernameInput: document.getElementById('username-input'),
  btnSaveUsername: document.getElementById('btn-save-username'),
  btnResetProgress: document.getElementById('btn-reset-progress'),
  conquestsContainer: document.getElementById('conquests-container')
};

// ==========================================================================
// MECANISMO DE ABAS (TABS)
// ==========================================================================
function setupTabs() {
  DOM.navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      sfx.playClick();
      const targetTab = link.getAttribute('data-tab');
      
      DOM.navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      
      DOM.tabContents.forEach(tab => {
        if (tab.id === `tab-${targetTab}`) {
          tab.style.display = 'block';
        } else {
          tab.style.display = 'none';
        }
      });

      if (targetTab === 'profile') {
        updateProfileTab();
      } else if (targetTab === 'badges') {
        renderAchievements();
      }
    });
  });

  function checkMobileLayout() {
    const isMobile = window.innerWidth <= 768;
    const desktopHeader = document.getElementById('desktop-stats-header');
    const mobileHeader = document.getElementById('mobile-stats-header');
    
    if (isMobile) {
      if (desktopHeader) desktopHeader.style.display = 'none';
      if (mobileHeader) mobileHeader.style.display = 'flex';
    } else {
      if (desktopHeader) desktopHeader.style.display = 'flex';
      if (mobileHeader) mobileHeader.style.display = 'none';
    }
  }
  
  window.addEventListener('resize', checkMobileLayout);
  checkMobileLayout();
}

// ==========================================================================
// EXIBIÇÃO DE STATS GLOBAIS NA TELA
// ==========================================================================
function updateStatsUI() {
  DOM.streakCounts.forEach(el => el.textContent = state.streak);
}

// ==========================================================================
// RENDERIZAÇÃO DO CAMINHO EM ZIG-ZAG (1 A 365 CONTÍNUO)
// ==========================================================================
let currentSelectedMonth = "janeiro";

function renderPath() {
  const monthData = BIBLE_PLAN[currentSelectedMonth];
  if (!monthData) return;
  
  const monthsList = Object.keys(BIBLE_PLAN);
  const monthIndex = monthsList.indexOf(currentSelectedMonth) + 1;
  DOM.unitNumber.textContent = `Unidade ${monthIndex}`;
  DOM.unitDescription.textContent = monthData.description;
  
  DOM.pathContainer.innerHTML = '';
  
  // Dia absoluto de início do mês correspondente
  const startAbsDay = MONTH_START_DAYS[currentSelectedMonth];
  
  monthData.days.forEach((dayInfo, index) => {
    // Dia absoluto do ano corrente (1 a 366)
    const absDayNum = startAbsDay + index;
    const isCompleted = state.completedDays.includes(absDayNum);
    
    let isActive = false;
    let isLocked = true;
    
    if (absDayNum === 1) {
      isLocked = false;
      isActive = !isCompleted;
    } else {
      const prevDayCompleted = state.completedDays.includes(absDayNum - 1);
      if (prevDayCompleted) {
        isLocked = false;
        isActive = !isCompleted;
      } else if (isCompleted) {
        isLocked = false;
        isActive = false;
      }
    }
    
    const amplitude = 95;
    const frequency = 0.8;
    const shiftX = Math.round(Math.sin(index * frequency) * amplitude);
    
    const nodeWrapper = document.createElement('div');
    nodeWrapper.className = 'path-node-wrapper';
    nodeWrapper.style.setProperty('--shift-x', shiftX);
    
    const nodeButton = document.createElement('button');
    nodeButton.className = 'path-node';
    
    const tooltip = document.createElement('div');
    tooltip.className = 'node-tooltip';
    
    if (isCompleted) {
      nodeButton.classList.add('completed');
      // CONCLUÍDO: Exibe o checkmark dourado ✓ conforme a solicitação
      nodeButton.innerHTML = `
        <svg class="node-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      `;
      tooltip.textContent = `Dia ${absDayNum}: ${dayInfo.reading} (Concluído!)`;
    } else if (isActive) {
      nodeButton.classList.add('active');
      // ATIVO: Exibe a contagem absoluta de 1 a 365 (absDayNum)
      nodeButton.innerHTML = `<span>${absDayNum}</span>`;
      tooltip.textContent = `Começar Dia ${absDayNum}: ${dayInfo.reading}`;
    } else {
      nodeButton.classList.add('locked');
      // BLOQUEADO: Exibe a contagem absoluta de 1 a 365 (absDayNum) com visual travado
      nodeButton.innerHTML = `<span>${absDayNum}</span>`;
      tooltip.textContent = `Bloqueado: Conclua o dia ${absDayNum - 1} primeiro`;
    }
    
    if (!isLocked) {
      nodeButton.addEventListener('click', () => {
        sfx.playClick();
        openReader(dayInfo, absDayNum);
      });
    } else {
      nodeButton.addEventListener('click', () => {
        sfx.playClick();
        speakMascot(`A leitura do dia ${absDayNum} está trancada! Realize a leitura do dia ${absDayNum - 1} em ordem para liberar.`);
        nodeButton.style.animation = "shake 0.3s";
        setTimeout(() => nodeButton.style.animation = "", 300);
      });
    }
    
    nodeWrapper.appendChild(nodeButton);
    nodeWrapper.appendChild(tooltip);
    DOM.pathContainer.appendChild(nodeWrapper);
  });
  
  // Atualiza progresso do mês ativo
  const totalDays = monthData.days.length;
  // Conta quantos dias desse mês foram concluídos
  let completedInMonth = 0;
  for (let idx = 0; idx < totalDays; idx++) {
    if (state.completedDays.includes(startAbsDay + idx)) {
      completedInMonth++;
    }
  }
  const percentage = Math.round((completedInMonth / totalDays) * 100);
  
  DOM.progressBar.style.width = `${percentage}%`;
  DOM.progressText.textContent = `${percentage}%`;
}

DOM.monthSelector.addEventListener('change', (e) => {
  sfx.playClick();
  currentSelectedMonth = e.target.value;
  renderPath();
});

// ==========================================================================
// MODAL DE LEITURA (FOCUS MODE & DEVOCIONAL)
// ==========================================================================
let activeReadingAbsDayNum = 1;
let activeReadingInfo = null;

const DEVOCIONAL_SUMMARIES = {
  "Gn 1-3": { quote: "No princípio, criou Deus os céus e a terra...", ref: "Gênesis 1:1", summary: "Nesta leitura, testemunhamos o sopro divino trazendo o universo e toda a sua harmonia à existência. Conhecemos a criação especial do homem e da mulher, o Éden, a infeliz queda decorrente da tentação e a promessa gloriosa da restauração final." },
  "Ex 1-4": { quote: "Eu Sou o que Sou. Assim dirás aos filhos de Israel...", ref: "Êxodo 3:14", summary: "A opressão de Israel no Egito desperta o agir libertador do Senhor. Testemunhamos o nascimento milagroso de Moisés, o seu chamado na sarça ardente no monte Horebe e a revelação do nome glorioso do Deus compassivo." },
  "Dt 15-18": { quote: "O Senhor teu Deus te levantará um profeta do meio de ti...", ref: "Deuteronômio 18:15", summary: "Moisés orienta o povo sobre as leis de partilha, perdão de dívidas no ano da remissão e a generosidade com o pobre. Ele aponta profeticamente para o Messias que virá ensinar a verdade eterna ao mundo." },
  "2Sm 4-7": { quote: "Estabelecerei o trono do seu reino para sempre...", ref: "2 Samuel 7:13", summary: "Davi é ungido rei sobre todo o Israel e estabelece Jerusalém como a capital da adoração. Testemunhamos o emocionante transporte da Arca da Aliança e a eterna promessa de Deus para a descendência do rei." },
  "Sl 23": { quote: "O Senhor é o meu pastor; nada me faltará.", ref: "Salmo 23:1", summary: "O hino de confiança mais profundo do mundo. Davi expressa a paz espiritual de ser guiado por águas tranquilas e pastos verdejantes sob o cuidado paternal do Bom Pastor, que nos defende no vale da escuridão." },
  "Mt 5-6": { quote: "Vós sois a luz do mundo. Não se pode esconder uma cidade sobre um monte...", ref: "Mateus 5:14", summary: "O Sermão do Monte abre o reino de Deus aos humildes de espírito. Jesus ensina as bem-aventuranças, a oração do Pai Nosso, a cura contra a ansiedade diária e a busca em primeiro lugar pelo Reino e sua justiça divina." },
  "Jo 1-2": { quote: "No princípio era o Verbo, e o Verbo estava com Deus...", ref: "João 1:1", summary: "O apóstolo do amor nos apresenta o Cristo eterno que se fez carne e habitou entre nós, cheio de graça e verdade. Vemos o início de seu ministério terreno e seu maravilhoso primeiro milagre ao transformar água em vinho em Caná." }
};

function openReader(dayInfo, absDayNum) {
  activeReadingAbsDayNum = absDayNum;
  activeReadingInfo = dayInfo;
  
  DOM.readerReadingTitle.textContent = dayInfo.reading;
  DOM.readerDaySubtitle.textContent = `Dia ${absDayNum} de 365 • ${DOM.monthSelector.options[DOM.monthSelector.selectedIndex].text}`;
  
  const customDevocional = DEVOCIONAL_SUMMARIES[dayInfo.reading] || {
    quote: "Toda a Escritura é inspirada por Deus e útil para o ensino, repreensão, correção...",
    ref: "2 Timóteo 3:16",
    summary: `Esta leitura nos convida a explorar em profundidade os capítulos de ${dayInfo.reading}. Reflita em silêncio sobre a sabedoria e a orientação espiritual contida nesses trechos bíblicos e busque aplicar esses conselhos em sua jornada diária com Deus.`
  };
  
  DOM.readerDevotionalQuote.textContent = `"${customDevocional.quote}"`;
  DOM.readerDevotionalRef.textContent = customDevocional.ref;
  DOM.readerCoreSummary.textContent = customDevocional.summary;
  
  const bookName = dayInfo.reading.split(" ")[0].toLowerCase();
  DOM.btnExternalBible.href = `https://www.bibliaonline.com.br/acf/${bookName}/1`;
  
  DOM.readerModal.classList.add('open');
  speakMascot(`Clique abaixo para registrar que você realizou a leitura do Dia ${absDayNum}!`);
}

DOM.btnCloseReader.addEventListener('click', () => {
  DOM.readerModal.classList.remove('open');
});

DOM.btnMarkAsRead.addEventListener('click', () => {
  DOM.readerModal.classList.remove('open');
  completeReadingDay();
});

// Ação de conclusão do dia de leitura
function completeReadingDay() {
  if (!state.completedDays.includes(activeReadingAbsDayNum)) {
    state.completedDays.push(activeReadingAbsDayNum);
    
    // Registra horários para conquistas matinais/noturnas
    const currentHour = new Date().getHours();
    if (currentHour < 8) {
      state.morningReadCount = (state.morningReadCount || 0) + 1;
    } else if (currentHour >= 22) {
      state.nightReadCount = (state.nightReadCount || 0) + 1;
    }
    
    calculateStreak();
    sfx.playSuccess();
    
    speakMascot(`Maravilhoso! Leitura do Dia ${activeReadingAbsDayNum} concluída! Ofensiva ativa de ${state.streak} dias seguidos.`);
    
    updateStatsUI();
    renderPath();
    saveState();
    checkMonthCompletion();
  }
}

function calculateStreak() {
  const todayStr = new Date().toISOString().split('T')[0];
  
  if (!state.lastReadDate) {
    state.streak = 1;
  } else {
    const lastDate = new Date(state.lastReadDate);
    const todayDate = new Date(todayStr);
    
    const diffTime = Math.abs(todayDate - lastDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      state.streak += 1;
    } else if (diffDays > 1) {
      state.streak = 1;
    }
  }
  
  state.lastReadDate = todayStr;
}

function checkMonthCompletion() {
  const monthData = BIBLE_PLAN[currentSelectedMonth];
  const startAbsDay = MONTH_START_DAYS[currentSelectedMonth];
  const totalDays = monthData.days.length;
  
  let completedInMonth = 0;
  for (let idx = 0; idx < totalDays; idx++) {
    if (state.completedDays.includes(startAbsDay + idx)) {
      completedInMonth++;
    }
  }
  
  if (completedInMonth === totalDays) {
    sfx.playLevelUp();
    speakMascot(`EXCEPCIONAL! Você completou todas as leituras bíblicas do mês de ${monthData.name}! Glória a Deus!`);
    
    setTimeout(() => {
      alert(`Parabéns! Você concluiu todas as leituras de ${monthData.name} do Plano Aliança Real!`);
    }, 500);
  }
}

// ==========================================================================
// FUNÇÕES DE EXIBIÇÃO DE COMUNICADOS DO MASCOTE "ALIANCINHA"
// ==========================================================================
function speakMascot(message) {
  if (DOM.mascotMessage) {
    DOM.mascotMessage.textContent = message;
    DOM.mascotMessage.style.animation = "pulse-soft 0.5s";
    setTimeout(() => DOM.mascotMessage.style.animation = "", 500);
  }
}

// ==========================================================================
// SISTEMA DE CONQUISTAS EXPANDIDO (BADGES TEMÁTICAS)
// ==========================================================================
function renderAchievements() {
  if (!DOM.conquestsContainer) return;
  DOM.conquestsContainer.innerHTML = '';
  
  const totalCompletedDays = state.completedDays.length;
  
  // Função auxiliar para verificar intervalo de dias concluídos
  function hasCompletedRange(start, end) {
    for (let d = start; d <= end; d++) {
      if (!state.completedDays.includes(d)) return false;
    }
    return true;
  }
  
  const achievements = [
    {
      id: "first_read",
      name: "Primeira Semente",
      desc: "Conclua o dia 1 e inicie o plano anual.",
      unlocked: totalCompletedDays > 0,
      icon: "🌱"
    },
    {
      id: "streak_7",
      name: "Fidelidade Semanal",
      desc: "Mantenha uma ofensiva de 7 dias de leitura seguidos.",
      unlocked: state.streak >= 7,
      icon: "🔥"
    },
    {
      id: "streak_30",
      name: "Fogo no Altar",
      desc: "Alcance uma ofensiva histórica de 30 dias seguidos.",
      unlocked: state.streak >= 30,
      icon: "🕯️"
    },
    {
      id: "morning_devotion",
      name: "Devocional Matutino",
      desc: "Conclua 5 leituras antes das 08:00h da manhã.",
      unlocked: (state.morningReadCount || 0) >= 5,
      icon: "☀️"
    },
    {
      id: "night_watch",
      name: "Guerreiro da Noite",
      desc: "Conclua 5 leituras após as 22:00h da noite.",
      unlocked: (state.nightReadCount || 0) >= 5,
      icon: "🌙"
    },
    {
      id: "genesis",
      name: "Sabedoria da Criação",
      desc: "Complete os capítulos de Gênesis (Dias 1 a 18).",
      unlocked: hasCompletedRange(1, 18),
      icon: "🌍"
    },
    {
      id: "exodus",
      name: "Caminho do Tabernáculo",
      desc: "Complete os capítulos de Êxodo (Dias 19 a 31).",
      unlocked: hasCompletedRange(19, 31),
      icon: "🛡️"
    },
    {
      id: "proverbs",
      name: "Coração Sábio",
      desc: "Complete Provérbios e Eclesiastes (Dias 188 a 205).",
      unlocked: hasCompletedRange(188, 205),
      icon: "🔑"
    },
    {
      id: "gospels",
      name: "Caminho da Graça",
      desc: "Complete os 4 Evangelhos de Jesus (Dias 267 a 304).",
      unlocked: hasCompletedRange(267, 304),
      icon: "✝️"
    },
    {
      id: "new_testament",
      name: "Nova Aliança",
      desc: "Complete todo o Novo Testamento (Dias 267 a 366).",
      unlocked: hasCompletedRange(267, 366),
      icon: "📖"
    },
    {
      id: "all_bible",
      name: "Aliança Eterna",
      desc: "Conclua com maestria todas as leituras dos 365 dias!",
      unlocked: totalCompletedDays >= 365,
      icon: "👑"
    }
  ];
  
  achievements.forEach(ach => {
    const card = document.createElement('div');
    card.className = `badge-card ${ach.unlocked ? 'unlocked' : ''}`;
    
    card.innerHTML = `
      <div class="badge-icon-wrapper">
        <span class="badge-icon" style="font-size:1.8rem; filter:${ach.unlocked ? 'none' : 'grayscale(1)'}">${ach.icon}</span>
      </div>
      <div class="badge-info">
        <span class="badge-name" style="${ach.unlocked ? 'color: var(--color-gold);' : ''}">${ach.name}</span>
        <span class="badge-desc">${ach.desc}</span>
      </div>
      ${ach.unlocked ? '<span style="color:var(--color-success); font-weight:800; font-size:0.8rem;">CONCLUÍDO</span>' : '<span style="color:#4b5563; font-size:0.8rem;">BLOQUEADO</span>'}
    `;
    
    DOM.conquestsContainer.appendChild(card);
  });
}

// ==========================================================================
// ABA DE PERFIL E EDIÇÃO DE DADOS
// ==========================================================================
function updateProfileTab() {
  const totalCompletedDays = state.completedDays.length;
  
  // Determina se é Pastor baseado na constante
  state.role = (state.username.trim() === PASTOR_NAME) ? "Pastor da Igreja Aliança Real" : "Membro da Igreja Aliança Real";
  
  DOM.profileName.textContent = state.username;
  DOM.profileTag.textContent = state.role;
  DOM.profileStreak.textContent = state.streak;
  DOM.profileRead.textContent = totalCompletedDays;
  DOM.usernameInput.value = state.username;
  
  const initials = state.username.trim().charAt(0).toUpperCase();
  document.querySelectorAll('.player-avatar').forEach(av => {
    if (av.textContent === 'U' || av.textContent === state.username.charAt(0)) {
      av.textContent = initials;
    }
  });
}

DOM.btnSaveUsername.addEventListener('click', () => {
  const newName = DOM.usernameInput.value.trim();
  if (newName) {
    state.username = newName;
    state.role = (newName === PASTOR_NAME) ? "Pastor da Igreja Aliança Real" : "Membro da Igreja Aliança Real";
    saveState();
    updateProfileTab();
    sfx.playSuccess();
    speakMascot(`Nome alterado com sucesso!`);
  }
});

DOM.btnResetProgress.addEventListener('click', () => {
  const confirmReset = confirm("Atenção: Isso zerará todas as suas conquistas, ofensivas e dias lidos. Deseja mesmo reiniciar?");
  if (confirmReset) {
    localStorage.removeItem('alianca_real_leitura_state_v2');
    state = {
      streak: 0,
      completedDays: [],
      lastReadDate: null,
      username: "Guerreiro da Fé",
      role: "Membro da Igreja Aliança Real",
      morningReadCount: 0,
      nightReadCount: 0
    };
    saveState();
    
    updateStatsUI();
    renderPath();
    updateProfileTab();
    sfx.playClick();
    
    speakMascot("Todo o progresso foi reiniciado. Pronto para recomeçar o plano anual!");
  }
});

// ==========================================================================
// INICIALIZAÇÃO GERAL DO SITE
// ==========================================================================
function init() {
  loadState();
  updateStatsUI();
  setupTabs();
  renderPath();
  
  setTimeout(() => {
    speakMascot(`Olá, ${state.username}! Pronto para caminhar com Deus pelas escrituras hoje? Escolha o dia no caminho dourado!`);
  }, 1000);
}

window.addEventListener('DOMContentLoaded', init);
