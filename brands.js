/* ============================================================
   ALMATY DUSH LOFT — бренд приложения «Замер + КП».
   Цвета: зелёный #152F2E / #1B4240, золотисто-жёлтый #D6BA79 / #CEAA52,
   кремовый текст #ECE6D8.
   ============================================================ */

const ACTIVE_BRAND = 'almatydushloft';

const BRANDS = {
  almatydushloft: {
    name: 'ALMATY DUSH LOFT',
    title: 'Замер и КП',
    colors: {
      form: {
        bg: '#152F2E', card: '#1B4240', inp: '#143531', border: '#3B6661',
        cream: '#ECE6D8', muted: '#9FB8AC', gold: '#D6BA79', red: '#E2827A'
      },
      pdf: {
        headerBg: '#152F2E', headerGold: '#D6BA79', headerText: '#ECE6D8',
        bgTop: [27, 66, 64], bgBottom: [11, 29, 28],
        gold: [214, 186, 121], cream: [236, 230, 216], muted: [159, 184, 172], border: [59, 102, 97]
      }
    },
    requisites: {
      phone: '+7 776 844 05 97',
      whatsapp: '+7 776 844 05 97',
      instagram: '@almaty_dush_loft'
    }
  }
};

function brandInfo() {
  const q = (typeof location !== 'undefined' && /[?&]brand=/.test(location.search))
    ? new URLSearchParams(location.search).get('brand')
    : null;
  const key = (q && BRANDS[q]) ? q : ACTIVE_BRAND;
  const b = BRANDS[key] || BRANDS.almatydushloft;
  const flat = {
    key: key,
    name: b.name,
    title: b.title || 'Замер и КП',
    phone: b.requisites.phone || '',
    whatsapp: b.requisites.whatsapp || '',
    instagram: b.requisites.instagram || '',
    form: b.colors.form
  };
  Object.keys(b.colors.pdf).forEach(k => { flat[k] = b.colors.pdf[k]; });
  return flat;
}