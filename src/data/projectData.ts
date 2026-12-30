import type { Project } from "../types/projectData";

/** Features built at LaiLao AppZap. Company code, so no demo or source links. */
export const projects: Project[] = [
  {
    id: "warehouse",
    title: { en: "Central Warehouse", lo: "ສາງສິນຄ້າກາງ" },
    problem: {
      en: "Restaurants with several branches need to know where their stock is, and move it to each branch without losing track.",
      lo: "ຮ້ານອາຫານທີ່ມີຫຼາຍສາຂາ ຕ້ອງຮູ້ວ່າສິນຄ້າຢູ່ໃສ ແລະ ສົ່ງສິນຄ້າໄປແຕ່ລະສາຂາ ໂດຍບໍ່ໃຫ້ຂໍ້ມູນຜິດພາດ.",
    },
    did: {
      en: "Helped build stock tracking from the warehouse to each branch: receiving, requests, picking, confirming and returns. Stock that expires first is used first.",
      lo: "ຮ່ວມພັດທະນາການຕິດຕາມສິນຄ້າ ຈາກສາງໄປຫາແຕ່ລະສາຂາ: ຮັບສິນຄ້າ, ຂໍເບີກ, ຈັດສິນຄ້າ, ຢືນຢັນ ແລະ ສົ່ງຄືນ. ສິນຄ້າທີ່ໝົດອາຍຸກ່ອນ ຈະຖືກໃຊ້ກ່ອນ.",
    },
    tech: ["React", "Node.js", "MongoDB"],
  },
  {
    id: "buffet",
    title: { en: "Buffet Mode", lo: "ໂໝດບຸບເຟ່" },
    problem: {
      en: "Buffet tables have a time limit, and staff need to see at a glance how much time each table has left.",
      lo: "ບຸບເຟ່ມີກຳນົດເວລາ ແລະ ພະນັກງານຕ້ອງເຫັນໄດ້ທັນທີ ວ່າແຕ່ລະໂຕະເຫຼືອເວລາເທົ່າໃດ.",
    },
    did: {
      en: "Helped build buffet packages with a time limit, QR ordering, a live countdown on each table and buffet bill printing.",
      lo: "ຮ່ວມພັດທະນາແພັກເກດບຸບເຟ່ ທີ່ມີກຳນົດເວລາ, ການສັ່ງອາຫານຜ່ານ QR, ການນັບຖອຍຫຼັງ ຢູ່ແຕ່ລະໂຕະ ແລະ ການພິມບິນບຸບເຟ່.",
    },
    tech: ["React", "Node.js", "MongoDB", "Electron"],
  },
  {
    id: "split-bill",
    title: { en: "Split Bill", lo: "ແຍກບິນ" },
    problem: {
      en: "Groups often want to pay separately, by amount or by what each person ate.",
      lo: "ລູກຄ້າທີ່ມາເປັນກຸ່ມ ມັກຢາກຈ່າຍແຍກກັນ ຕາມຈຳນວນເງິນ ຫຼື ຕາມອາຫານທີ່ແຕ່ລະຄົນກິນ.",
    },
    did: {
      en: "Helped build bill splitting by amount or by dishes, with partial payment and a separate receipt for each part.",
      lo: "ຮ່ວມພັດທະນາການແຍກບິນ ຕາມຈຳນວນເງິນ ຫຼື ຕາມລາຍການອາຫານ ພ້ອມການຈ່າຍບາງສ່ວນ ແລະ ໃບບິນແຍກກັນ.",
    },
    tech: ["React", "Node.js", "MongoDB", "Electron"],
  },
  {
    id: "shift-report",
    title: { en: "Shift Report", lo: "ລາຍງານປິດກະ" },
    problem: {
      en: "At the end of a shift, managers need a clear summary of sales and cash.",
      lo: "ເມື່ອປິດກະ, ຜູ້ຈັດການຕ້ອງການສະຫຼຸບຍອດຂາຍ ແລະ ເງິນສົດ ທີ່ຊັດເຈນ.",
    },
    did: {
      en: "Helped build a report that shows profit, cash difference, items sold and average spend per bill and per guest, with a printed summary.",
      lo: "ຮ່ວມພັດທະນາລາຍງານ ທີ່ສະແດງກຳໄລ, ສ່ວນຕ່າງເງິນສົດ, ສິນຄ້າທີ່ຂາຍໄດ້ ແລະ ຍອດໃຊ້ຈ່າຍສະເລ່ຍ ຕໍ່ບິນ ແລະ ຕໍ່ລູກຄ້າ ພ້ອມພິມໃບສະຫຼຸບ.",
    },
    tech: ["React", "Node.js", "MongoDB"],
  },
];
