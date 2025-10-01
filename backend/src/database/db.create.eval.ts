import db from "../config/database.conf.ts";

const insertEvalSystem = `
insert into aspect(aspect) values ("SIFAT"), ("KETAATAN"),("ARAH KERJA"),("KEPEMIMPINAN"),("AKTIFITAS"),("PERGAULAN"),("GAYA KERJA");

insert into traits (sifat, code, aspectId) values ("Menyelesaikan tugas pribadi", "N", 3), ("Perananan sebagai pekerja keras", "G", 3), ("Hasrat untuk berprestasi", "A", 3), ("peranan sebagai pemimpin", "L", 4), ("Mengednalikan orang lain", "P", 4), ("Mudah membuat keputusan", "I", 4), ("Tempo kerja", "T", 5), ("Stamina", "V", 5), ("Pergaulan luas", "S",6), ("Kebutuhan terhadap kelompok", "B", 6), ("Kebutuhan untuk mendekat dan menyayangi", "O", 6), ("Mendapatkan perhatian", "X", 6), ("Suka pekerjaan yang teratur", "C", 7), ("Suka pekerjaan yang terperinci", "D", 7), ("Tipe teoritis", "R", 7), ("Hasrat untuk berubah", "Z", 1), ("Pengendalian emosi", "E", 1), ("Agresifitas", "K", 1), ("Dukungan untuk atasan", "F", 2), ("Kebutuhan untuk taat aturan dan arahan", "W", 2);
`;

db.query(insertEvalSystem, function (err: any) {
  if (err) {
    console.error(
      "PAPI Kostick evaluation system failed to insert to database",
    );
    throw err;
  } else {
    console.log("Successfully inserted PAPI Kostick evauluation system ");
  }
});
