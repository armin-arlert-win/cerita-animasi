// Cerita Pendek Terbaik untuk Animasi AI — entry program.
// Writes one original short story (at most 1000 characters, in Indonesian)
// to entry.txt in the output directory the grader mounts.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "Tara menanam gigi susunya di bawah pohon mangga, seperti kata Nenek: " +
  '"Nanti tumbuh pohon gigi." Setiap sore ia menyiram lubang itu dengan ' +
  "kaleng bekas, lalu menunggu. Seminggu berlalu, tak ada apa-apa. Ia " +
  "mengintip dari jendela tiap pagi, berharap. Tara hampir menyerah — " +
  "sampai suatu pagi, tunas putih muncul dari tanah. Pohon itu tumbuh " +
  "cepat, lalu berbunga putih kecil-kecil, seperti gigi susu yang " +
  "tersenyum. Tara memetik satu kuntum dan memberikannya pada Nenek, yang " +
  "giginya sudah tanggal semua. Nenek tertawa, memperlihatkan gusi " +
  'ompongnya, lalu menyelipkan kuntum itu di telinganya seperti anting. ' +
  '"Lihat," katanya, "pohonmu memberiku gigi baru." Sejak hari itu, ' +
  "setiap gigi Tara yang tanggal ia tanam di kebun, dan setiap musim " +
  "bunga, Nenek memakai anting bunga gigi — tertawa paling keras di " +
  "seluruh kampung.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// The gate requires 1 to 1000 characters: refuse to write an over-long
// story rather than let an invalid entry reach the judge.
if (STORY.length < 1 || STORY.length > 1000) {
  throw new Error(`story is ${STORY.length} characters, must be 1-1000`);
}
if (STORY.trim().length === 0) {
  throw new Error("story must not be only white space");
}
writeFileSync(join(outDir, "entry.txt"), STORY, "utf8");
