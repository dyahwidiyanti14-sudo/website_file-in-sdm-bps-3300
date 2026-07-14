type FileEntry = {
  type: "file";
  title: string;
  url: string;
  cta?: string;
  fileType?: "pdf" | "ppt";
  icon?: string;
  iconColor?: string;
};

type HeaderEntry = { type: "header"; text: string; icon: string };
type SubheaderEntry = { type: "subheader"; text: string };

type ContentEntry = FileEntry | HeaderEntry | SubheaderEntry;

interface Section {
  title: string;
  icon: string;
  items: ContentEntry[];
}

function file(title: string, url: string, opts: Partial<FileEntry> = {}): FileEntry {
  return { type: "file", title, url, ...opts };
}

function header(text: string, icon: string): HeaderEntry {
  return { type: "header", text, icon };
}

function sub(text: string): SubheaderEntry {
  return { type: "subheader", text: `[ ${text} ]` };
}

const sections: Section[] = [
  {
    title: "Sistem Informasi ASN",
    icon: "fa-laptop-code",
    items: [
      file("Peraturan BKN No. 1 Tahun 2023 tentang Pemblokiran Data Kepegawaian", "https://drive.google.com/file/d/1jwuVOyV0Nby9jMyGeu4d4L-3RFdH15Ea/view?usp=drive_link"),
      file("Peraturan BKN Nomor 7 Tahun 2023 - SIASN", "https://drive.google.com/file/d/1Rf64cX-jicPVm9pi_aXt5njNljLVKcdj/view?usp=drive_link"),
    ],
  },
  {
    title: "Pola Karir ASN",
    icon: "fa-chart-line",
    items: [
      file("Peraturan BKN Nomor 2 Tahun 2025 - Kenaikan Pangkat Reguler PNS", "https://drive.google.com/file/d/1nDGE4bGoVmjVMUOXm61MJrnZzMmXiGy6/view?usp=drive_link"),
      file("Peraturan BKN Nomor 4 Tahun 2025 - Periodisasi Kenaikan Pangkat PNS", "https://drive.google.com/file/d/1GXKy8t28xzXorphJcMEqnc-lwxLtxjZf/view?usp=drive_link"),
      file("Permen PANRB No. 22 Tahun 2021 - Pola Karier PNS", "https://drive.google.com/file/d/1wUMfkSklx3zT7dUsB76gA2u_o2HNXnKl/view?usp=drive_link"),
    ],
  },
  {
    title: "Perlindungan ASN",
    icon: "fa-user-shield",
    items: [
      file("Perpres Nomor 82 Tahun 2018 - Jaminan Kesehatan", "https://drive.google.com/file/d/1Uan0B_onADeHyICEkjlHejvS9v4fk8Mh/view?usp=drive_link"),
      file("PP Nomor 66 Tahun 2017", "https://drive.google.com/file/d/1NI2ByXZGff_Kz6OGfsg57GQ3QzPaeP9E/view?usp=drive_link"),
      file("PP Nomor 70 Tahun 2015 - JKK dan JKM bagi ASN", "https://drive.google.com/file/d/1Pj_OU_tiqusHj4uZCF15G1HTlMQP62Yq/view?usp=drive_link"),
    ],
  },
  {
    title: "Penyusunan & Penetapan Kebutuhan ASN",
    icon: "fa-users-cog",
    items: [
      file("Peraturan BKN Nomor 9 Tahun 2022 - Tata Cara Penyusunan Kebutuhan ASN", "https://drive.google.com/file/d/1ZGqXQLbRXDF3420EIZDlpWvZKINlSGNm/view?usp=drive_link"),
      file("Permenpan RB Nomor 1 Tahun 2020 - Pedoman Analisis Jabatan dan Analisis Beban Kerja", "https://drive.google.com/file/d/1sL2SiNcJja_qK0uj6aYhjfEYmsLjVyld/view?usp=drive_link"),
    ],
  },
  {
    title: "Penugasan ASN",
    icon: "fa-briefcase",
    items: [
      file("Peraturan Menpan RB Nomor 4 Tahun 2025", "https://drive.google.com/file/d/1ADFFXo-YD1cRS5qSnpbZr2H1ge-eShbC/view?usp=drive_link"),
      file("Peraturan BKN Nomor 16 Tahun 2022 - Tata Cara Penetapan Penugasan PNS", "https://drive.google.com/file/d/1TSF9Jad08ii1JQ5Ic_EA97BeDi8pdGHE/view?usp=drive_link"),
      file("PermenPANRB 62 Tahun 2020 - Penugasan PNS", "https://drive.google.com/file/d/1v0VDLl5i9Z9SldC7pDhoBJ68SjPw5emg/view?usp=drive_link"),
    ],
  },
  {
    title: "Penilaian Kerja ASN",
    icon: "fa-chart-line",
    items: [
      file("Peraturan BKN No 4 Tahun 2024", "https://drive.google.com/file/d/1IybLBGKLP50GucDxBam1Qw1Ad_bNJF9t/view?usp=drive_link"),
      file("SE Menpan RB No. 3 Tahun 2023 - Tata Cara Penetapan Predikat Kinerja", "https://drive.google.com/file/d/1RrBYLxWXUebB9Z2NJRB7ZcBhw_Ejs9w0/view?usp=drive_link"),
      file("Permen PANRB No. 6 Tahun 2022 - Pengelolaan Kinerja ASN", "https://drive.google.com/file/d/1S62Pdztv1TzaXBTgtZRQivj6-QKRGQ-Y/view?usp=drive_link"),
      file("Peraturan BKN No. 26 Tahun 2019 - Penilaian Kompetensi PNS", "https://drive.google.com/file/d/1XjCyTJaeOZAMYcPFsrE5yFAmSO16dzLB/view?usp=drive_link"),
      file("PP Nomor 30 Tahun 2019 - Penilaian Kinerja PNS", "https://drive.google.com/file/d/18h_jRmyxmroKO-LCJTUNLRepXbMSF1mn/view?usp=drive_link"),
    ],
  },
  {
    title: "Penghargaan ASN",
    icon: "fa-medal",
    items: [
      file("UU No. 20 Tahun 2009 - Gelar, Tanda Jasa, dan Tanda Kehormatan", "https://drive.google.com/file/d/1TuLjTm0DtGKi5AWRTZn6FuPugqAc2gVS/view?usp=drive_link"),
      file("PP No. 35 Tahun 2010 - Pelaksanaan UU No. 20 Tahun 2009", "https://drive.google.com/file/d/1leHDQpjuLV9FoBxCx9vWSBlmrx8C-zcH/view?usp=drive_link"),
    ],
  },
  {
    title: "Penggajian, Tunjangan & Fasilitas ASN",
    icon: "fa-hand-holding-usd",
    items: [
      header("Gaji", "fa-money-bill-wave"),
      file("Peraturan BKN No. 1 Tahun 2024 - Penyesuaian Gaji Pokok PNS", "https://drive.google.com/file/d/18YbwJALY5NTkC6eGWq1Wj_LmwZzYd5Qq/view?usp=drive_link"),
      file("PP Nomor 5 Tahun 2024 - Peraturan Gaji PNS", "https://drive.google.com/file/d/1tPGbOHavcv4ARcfjQxOhcqNinmj6GUOf/view?usp=drive_link"),

      header("Izin Perkawinan & Perceraian", "fa-users"),
      file("PP No. 10 Tahun 1983 - Izin Perkawinan dan Perceraian Bagi PNS", "https://drive.google.com/file/d/1fHdBrbw3DGAt69ztTTWHEh4CfwdYixsK/view?usp=drive_link"),
      file("PP No. 45 Tahun 1990 - Perubahan Izin Perkawinan & Perceraian", "https://drive.google.com/file/d/1r7iYIKiw98be52ro8I47D17wigERlIsR/view?usp=drive_link"),

      header("Tunjangan Kinerja", "fa-coins"),
      file("Peraturan BPS No. 3 Tahun 2024 - Pemberian Tunjangan Kinerja", "https://drive.google.com/file/d/1sJKPwm57x8FZT3NAhOEtuuu25T9EubJV/view?usp=drive_link"),
      file("Peraturan BKN No. 10 Tahun 2022", "https://drive.google.com/file/d/1nrkxTRQm-Pu4u8gZdmeUOB_0pzzh0ETD/view?usp=drive_link"),
      file("Peraturan BKN No. 5 Tahun 2020 - Tata Cara Pemberian & Pemotongan Tukin", "https://drive.google.com/file/d/1xq5OcS77m51NifqJvkpmc-A920ErnPRD/view?usp=drive_link"),
      file("Perpres No. 122 Tahun 2015 - Tukin Pegawai BPS", "https://drive.google.com/file/d/1HSxeNQq1v7bTt09M_XWFhVKN562HmkKg/view?usp=drive_link"),
      file("Perka BPS No. 29 Tahun 2014 - Perubahan Kedua Perka BPS 77", "https://drive.google.com/file/d/1waC8QJ8no8oNGeVTaTxKWOoBLyafnXdd/view?usp=drive_link"),
      file("Perka BPS No. 77 Tahun 2012 - Teknis Pelaksanaan Tukin", "https://drive.google.com/file/d/19kMjpyBS8JAXjZ-X6IWH3wySh4AWLO9s/view?usp=drive_link"),
      file("Perka BPS No. 15 Tahun 2013 - Teknis Pelaksanaan Tukin", "https://drive.google.com/file/d/1JMafSFog3KwNB9WEaMkTE4fZ722mQjbk/view?usp=drive_link"),
      file("PP No. 3 Tahun 2006 - Tunjangan Jabatan Struktural", "https://drive.google.com/file/d/1zC1lYe9mQ4gbRRF3estOYgAE-ZSFlDMd/view?usp=drive_link"),
    ],
  },
  {
    title: "Pengembangan Kompetensi ASN",
    icon: "fa-graduation-cap",
    items: [
      header("Pengembangan Kompetensi PNS", "fa-user-graduate"),
      file("Peraturan LAN No. 10 Tahun 2018 - Pengembangan Kompetensi PNS", "https://drive.google.com/file/d/1gvwY3e9hWTIAV3VlOOeCscpB4aoYxAuG/view?usp=drive_link"),
      file("SE No. 28 Tahun 2021 - Pengembangan Kompetensi Jalur Pendidikan", "https://drive.google.com/file/d/1NpZTB55Ub-wIc7r_asnz73av7YDemyz3/view?usp=drive_link"),
      file("SE Kepala BKN No. 4 Tahun 2025 - Pedoman Akreditasi Penilaian Kompetensi", "https://drive.google.com/file/d/1RMQdlOgQoDao03MA4psh2N6Z0uZwuDOe/view?usp=drive_link"),

      sub("Melalui Tugas Belajar"),
      file("Peraturan BPS No. 1 Tahun 2025 - Tugas Belajar PNS BPS", "https://drive.google.com/file/d/1auKWZseeAS0XO9KxLAIEU2u9UUUwddZi/view?usp=drive_link"),
      file("Perka BPS No. 48 Tahun 2012 - Tugas Belajar & Izin Belajar", "https://drive.google.com/file/d/1GulNaJ_0qSa8l-aQ8UmLsk5XRsB4CH5E/view?usp=drive_link"),

      sub("Melalui Uji Kompetensi Jabfung"),
      file("Peraturan BPS No. 7 Tahun 2023 - Ujikom JF Prakom", "https://drive.google.com/file/d/11NAVNuaRzyUTn_O1qpRYfrs5C9oryO37/view?usp=drive_link"),
      file("Peraturan BPS No. 2 Tahun 2023 - Ujikom JF Statistisi", "https://drive.google.com/file/d/1l-hcasT_04xc1ICjrG7qBbnumJJBXzVa/view?usp=drive_link"),

      header("Pengembangan Kompetensi PPPK", "fa-user-tie"),
      file("Peraturan LAN No. 15 Tahun 2020 - Pengembangan Kompetensi PPPK", "https://drive.google.com/file/d/1GpqpR57IVnRFfM-Okol2YxdHE8j4IsUZ/view?usp=drive_link"),
    ],
  },
  {
    title: "Pengembangan Karir ASN",
    icon: "fa-chart-line",
    items: [
      file("Peraturan BKN No. 28 Tahun 2020 - Rencana Pengembangan Karir PNS", "https://drive.google.com/file/d/1rlwUIclrO8Bo-iDOx6C1nP-qn6IBk32g/view?usp=drive_link"),
    ],
  },
  {
    title: "Pengadaan ASN",
    icon: "fa-user-plus",
    items: [
      file("Peraturan BKN No. 6 Tahun 2024 - Pendayagunaan Aparatur Negara", "https://drive.google.com/file/d/1XtayIoZ8KTqJqNUFxOCJP7c5e-rzV9Oy/view?usp=drive_link"),
      file("Peraturan BKN No. 9 Tahun 2022 - Penyusunan Kebutuhan ASN", "https://drive.google.com/file/d/1UUkvQU_dMnbN7ySiLwt9ZbbKVkCTE2LX/view?usp=drive_link"),
      file("PermenPANRB No. 6 Tahun 2024 - Pengadaan Pegawai ASN", "https://drive.google.com/file/d/1zfHQ9aJ0E7k23AeJAiD4E_GgFioOnFk0/view?usp=drive_link"),

      header("Pengadaan PNS", "fa-id-badge"),
      file("PermenPANRB No. 52 Tahun 2021 - Pengadaan PNS", "https://drive.google.com/file/d/1ibLxTTnKoxrjyKl-zjtC_hgNaLfnijOg/view?usp=drive_link"),
      file("PermenPANRB No. 27 Tahun 2021 - Pengadaan PNS", "https://drive.google.com/file/d/1Jec1oal59XqeYrkd6TBFREUQ71MUIgL2/view?usp=drive_link"),
      file("PermenPANRB No. 23 Tahun 2019 - Kriteria & Seleksi CPNS", "https://drive.google.com/file/d/1bZuzRAumYBEHJ1-I3fgbbbolLqx0lrhU/view?usp=drive_link"),

      header("Pengadaan PPPK", "fa-handshake"),
      file("Keputusan Menpan RB No. 16 Tahun 2025 tentang PPPK", "https://drive.google.com/file/d/1Jr7upe7J6W-_Y1xwCFKX8MMRc8cWD64C/view?usp=drive_link"),
      file("SE Kepala BKN No. 6 Tahun 2025 - NI PPPK Paruh Waktu", "https://drive.google.com/file/d/1P6kxasBd81NEtOe4ymSOg7S9Lw5NW5Wb/view?usp=drive_link"),
      file("PermenPANRB No. 14 Tahun 2023 - Pengadaan PPPK JF", "https://drive.google.com/file/d/1lLObdlsSwM-tSGD1twdrUe18Fm06EcfO/view?usp=drive_link"),
      file("Peraturan BKN No. 18 Tahun 2020 - Juknis Pengadaan PPPK", "https://drive.google.com/file/d/1VRYBpCF6wkf6Sfm2KNz53mXVWimZvNT6/view?usp=drive_link"),
    ],
  },
  {
    title: "Pemberhentian ASN",
    icon: "fa-user-slash",
    items: [
      file("Peraturan BKN No. 3 Tahun 2020 - Juknis Pemberhentian PNS", "https://drive.google.com/file/d/1RAKRF1wlzu_ao9u3g5Rr1HF5MYlHZINz/view?usp=drive_link"),
      file("PP No. 19 Tahun 2013 - Perubahan Keempat PP 32/1979", "https://drive.google.com/file/d/1K2KDNljmA5kv-os8X3P4-yoBF9RSZ0qn/view?usp=drive_link"),
      file("PP No. 44 Tahun 2011 - Perubahan Ketiga PP 32/1979", "https://drive.google.com/file/d/1aBR5VHbaBhiQrFaiNv-kRAvBk1B0X_2r/view?usp=drive_link"),
      file("PP No. 65 Tahun 2008 - Perubahan Kedua PP 32/1979", "https://drive.google.com/file/d/1AiqZ3TpXurDbLa0ngMg0bPKxQh3rDgrE/view?usp=drive_link"),
    ],
  },
  {
    title: "Pedoman Pelaksanaan Kerjasama",
    icon: "fa-handshake",
    items: [
      file("PERKA BPS No. 10 Tahun 2024 - Pedoman Kerja Sama BPS", "https://drive.google.com/file/d/1hQsjfgEZOLOpEqATniboagEIx37kScv_/view?usp=drive_link"),
      file("Peraturan BPS No. 85 Tahun 2016 - Pedoman Kerja Sama", "https://drive.google.com/file/d/10o9BVbJ409KT4b-7yTsKMAfNlYpXjisx/view?usp=drive_link"),
    ],
  },
  {
    title: "Pangkat & Jabatan ASN",
    icon: "fa-briefcase",
    items: [
      header("Jabatan Administrasi", "fa-sitemap"),
      file("Permenpan No. 28 Tahun 2019 - Penyetaraan Jabatan Administrasi ke JF", "https://drive.google.com/file/d/16WnfP8JBJRsdVvgjzsTqVCeUiJUUjLkt/view?usp=drive_link"),

      header("Jabatan Fungsional", "fa-tools"),
      file("Permen PANRB Nomor 1 Tahun 2023 tentang Jabatan Fungsional", "https://drive.google.com/file/d/1AIl_sIY7LmupeLRyO50aYgocw699t_qS/view?usp=drive_link"),
      file("Peraturan BKN No. 3 Tahun 2023 - AK Kenaikan Pangkat JF", "https://drive.google.com/file/d/1hodEUbP0NpOX9wQxxAY41bFi187vZhPD/view?usp=drive_link"),
      file("Peraturan BKN No. 11 Tahun 2022 - Pembinaan Kepegawaian JF", "https://drive.google.com/file/d/1cFjJMN8ZC2ikQJYzlFGey3fDO0dPoThE/view?usp=drive_link"),
      file("(Dicabut) PP No. 40 Tahun 2010 - Perubahan PP 16/1994", "https://drive.google.com/file/d/10Nm6SYUfUiAW4QlhXTGwdrN380lA0AMd/view?usp=drive_link"),

      sub("Jabatan Fungsional Spesifik"),
      file("PermenpanRB No. 3 Tahun 2014 - JF Penyuluh Hukum & AK", "https://drive.google.com/file/d/1yFqazbr4D-xmKmftSdcJu2g6hkBFZT55/view?usp=drive_link"),
      file("Peraturan BPS No. 7 Tahun 2023 - Ujikom JF Prakom", "https://drive.google.com/file/d/15tc7d93aRDp3baIZabHniyTU2Zk72uO6/view?usp=drive_link"),
      file("Permenpan RB Nomor 32 Tahun 2020 - Pranata Komputer", "https://drive.google.com/file/d/18Lnyx8o8YrHmSXDZRLcN-vEIHcKLnGN7/view?usp=drive_link"),
      file("Peraturan BPS No. 7 Tahun 2019 - Inpassing JF Prakom", "https://drive.google.com/file/d/1LzLfcPZKxi4iqND3V2T3PEPIEUvq78Eu/view?usp=drive_link"),
      file("Perka BPS No. 27 Tahun 2017 - Inpassing JF Prakom", "https://drive.google.com/file/d/1NOIz5P2KkgeZJYfH9Crh1nR8uI2kPEa7/view?usp=drive_link"),
      file("Salinan Perban No. 2 Tahun 2023 - Ukom JF Statistisi", "https://drive.google.com/file/d/1DzLn4IVBE7rjvaBQU8jbBMUycONNxaWJ/view?usp=drive_link"),
      file("Permen PANRB No. 13 Tahun 2022 - Asisten Statistisi", "https://drive.google.com/file/d/18BOPTxRPZ-WG9suD79lx-oEEUDgpaf3f/view?usp=drive_link"),
      file("Permen PANRB No. 12 Tahun 2022 - Statistisi", "https://drive.google.com/file/d/1HDhhhYvv2xDtla9WBEnsQcisa2quGArj/view?usp=drive_link"),
      file("Peraturan BPS No. 6 Tahun 2019 - Inpassing JF Statistisi", "https://drive.google.com/file/d/1yGRgEP1ZLmbgbGbzX6fAFHhEEzBa4Prf/view?usp=drive_link"),
      file("Perka BPS No. 26 Tahun 2017 - Inpassing JF Statistisi", "https://drive.google.com/file/d/1qiM1yt8djTxCL7_D8-K6YXX0yTEmbcxD/view?usp=drive_link"),
      file("PermenPANRB No. 19 Tahun 2013 - JF Statistisi & AK", "https://drive.google.com/file/d/1vIIPWVBunbPyWP15C-HThbFMygfFi0hO/view?usp=drive_link"),

      sub("JF Manajemen & SDM Aparatur"),
      file("Peraturan BKN No. 5 Tahun 2022 - JF Auditor Manajemen ASN", "https://drive.google.com/file/d/1P7ed94S--hHb797tPwaNZkWCSqM3Jo5R/view?usp=drive_link"),
      file("Peraturan BKN No. 2 Tahun 2022 - JF Analis SDM Aparatur", "https://drive.google.com/file/d/1UO4-MnoiQdiyvQf1JSu1Qbyz9Y6_m3gj/view?usp=drive_link"),
      file("Peraturan BKN No. 3 Tahun 2022 - JF Asesor SDM Aparatur", "https://drive.google.com/file/d/1j8tLPIjXelJFxanilE62vkWiB0iiHG_7/view?usp=drive_link"),
      file("Peraturan BKN No. 4 Tahun 2022 - JF Pranata SDM Aparatur", "https://drive.google.com/file/d/1jSQLE3BUMsCYEweVLYZBa9wEHFV7cCS1/view?usp=drive_link"),

      header("Jabatan Pimpinan Tinggi", "fa-users-cog"),
      file("Permenpan No. 15 Tahun 2019 - Pengisian JPT secara Terbuka", "https://drive.google.com/file/d/12ZlsoZTI2SD7ndKV7BsX0WlRe5tmhYqp/view?usp=drive_link"),
      file("PermenPANRB No. 13 Tahun 2014 - Tata Cara Pengisian JPT Terbuka", "https://drive.google.com/file/d/1EchHIFjOrvDOmyuuFK0BMlcYEZfFAxXl/view?usp=drive_link"),

      header("Jabatan & Kelas Jabatan di BPS", "fa-layer-group"),
      file("Peraturan BPS No. 6 Tahun 2023 - Perubahan Kelas Jabatan", "https://drive.google.com/file/d/1dbiaAtg37ipvKhZzyImQON1nStFqDgBY/view?usp=drive_link"),
      file("PP BPS No. 2 Tahun 2022 - Jabatan dan Kelas Jabatan BPS", "https://drive.google.com/file/d/1JOzuosyJEU2jik_i5ankuqpdwWJ3bd-Q/view?usp=drive_link"),
      file("Peraturan BPS No. 101 Tahun 2018 - Perubahan Keempat", "https://drive.google.com/file/d/19rATJsPbBbk3eZjgRgNL6wRmILQe-qwT/view?usp=drive_link"),
      file("Perka BPS No. 100 Tahun 2015", "https://drive.google.com/file/d/1cggbFTPmlGO1j0nT2p5jycS5mVonu9tl/view?usp=drive_link"),
      file("Perka BPS No. 76 Tahun 2012", "https://drive.google.com/file/d/1DoKp-gr9OAcpN3A79Uz18iFPEWQhcXkL/view?usp=drive_link"),

      header("Mandat & Delegasi Kewenangan", "fa-file-signature"),
      file("Peraturan BPS No. 1 Tahun 2022 - Delegasi Manajemen PNS", "https://drive.google.com/file/d/1sEaveLnB-3BxDW2D6ippgLgfaK-CELnH/view?usp=drive_link"),
      file("Perka BPS No. 38 Tahun 2013 - Kuasa & Pendelegasian Kewenangan", "https://drive.google.com/file/d/1QYWqQI_B_tpGhoSXZE_QESQSLuXzAp2B/view?usp=drive_link"),
    ],
  },
  {
    title: "Organisasi & Tata Kerja BPS",
    icon: "fa-sitemap",
    items: [
      file("Peraturan BPS No. 2 Tahun 2025 - OTK BPS", "https://drive.google.com/file/d/1cyF9VUYW4dFSJgOwtNfjKcHoRRd-P932/view?usp=drive_link"),
      file("Peraturan BPS No. 5 Tahun 2023 - OTK BPS Provinsi & Kab/Kota", "https://drive.google.com/file/d/1JbkARy5vDTh9EK93oIbWpwy6JI6yWHdc/view?usp=drive_link"),
      file("Peraturan BPS No. 7 Tahun 2020 - OTK BPS", "https://drive.google.com/file/d/1XCnY5meO2kdl_4C-W5SVlfXEx8UQIszQ/view?usp=drive_link"),
      file("Peraturan BPS No. 8 Tahun 2020 - OTK BPS Provinsi & Kab/Kota", "https://drive.google.com/file/d/1eC3n7SzKqdsCDMKzUNLlwN5k5lMMYyiK/view?usp=drive_link"),
      file("Perka BPS No. 7 Tahun 2008 - Organisasi dan Tata Kerja BPS", "https://drive.google.com/file/d/133A589-cx5LzmdezPcQLQ4UMpzu0scvw/view?usp=drive_link"),
    ],
  },
  {
    title: "Mutasi ASN",
    icon: "fa-exchange-alt",
    items: [
      sub("Penempatan PNS di Lingkungan BPS"),
      file("Terbaru: Perban No. 2 Tahun 2026 - Penempatan PNS", "https://drive.google.com/file/d/1o46cTxHBy-uSiqSDVn7Dxa2GMeeoY3ys/view?usp=drive_link"),
      file("Peraturan BPS No. 4 Tahun 2022 - Penempatan PNS", "https://drive.google.com/file/d/1W1sIDgG3clr0-nxpfwv7-hVPQ97DXSrR/view?usp=drive_link"),

      sub("Pengangkatan & Perpindahan Pegawai"),
      file("PP No. 100 Tahun 2000 - Jabatan Struktural", "https://drive.google.com/file/d/1Tu2c1b1_9ZEIjIedynWZFmAtxNrIlamO/view?usp=drive_link"),
      file("Permendagri No. 10 Tahun 2006 - Perpindahan PNS Pusat/Daerah", "https://drive.google.com/file/d/1Dk4wDTFaH8184HpbCEUC00ljl2JJWY8H/view?usp=drive_link"),
      file("Perka BPS No. 6 Tahun 2013 - Pola Penempatan/Pemindahan", "https://drive.google.com/file/d/1upAO3-eLF7GgCv2p52J8wU4U_HsQNuyV/view?usp=drive_link"),
      file("(Dicabut) PP No. 96 Tahun 2000 - Wewenang Pengangkatan/Mutasi", "https://drive.google.com/file/d/1kwVYOh71IXQd_uuiosZwn9Gtp9TZ4kO3/view?usp=drive_link"),

      sub("Tata Cara Mutasi"),
      file("Peraturan BKN No. 5 Tahun 2019 tentang Mutasi", "https://drive.google.com/file/d/1z2UwlQwa93nOtRBc02WWU6cDZpapGmub/view?usp=drive_link"),

      header("Uraian Tugas Jabatan", "fa-tasks"),
      file("Perka BPS No. 1 Tahun 2009 - Uraian Tugas Struktural BPS", "https://drive.google.com/file/d/1asOS0m3fzuvPUdMffBVe2OZazCo0dQdj/view?usp=drive_link"),
    ],
  },
  {
    title: "Manajemen ASN",
    icon: "fa-user-cog",
    items: [
      sub("Kode Etik & Dasar Hukum"),
      file("UU Nomor 20 Tahun 2023 tentang ASN", "https://drive.google.com/file/d/1ihQxY_M2g477Jo239A5b1sRhJGp8odxb/view?usp=drive_link"),

      sub("Materi Manajemen ASN"),
      file("Materi Manajemen ASN BPS (Bagian 2)", "https://docs.google.com/presentation/d/1y8nbYoQTxoopsOJLy_LOHkoStoWAmTmk/edit?usp=drive_link", { fileType: "ppt", cta: "Lihat Materi Presentasi" }),
      file("Materi Manajemen ASN BPS (Bagian 1)", "https://docs.google.com/presentation/d/1ZGacPQaRN9zrSpigKgrdHweq7acH1owF/edit?usp=drive_link", { fileType: "ppt", cta: "Lihat Materi Presentasi" }),

      sub("PP Manajemen PNS & PPPK"),
      file("PP No. 17 Tahun 2020 - Manajemen PNS", "https://drive.google.com/file/d/1wmlXNwC2nIYtix2PRRvUbE5JNKqUi-js/view?usp=drive_link"),
      file("PP No. 49 Tahun 2018 - Manajemen PPPK", "https://drive.google.com/file/d/1KXEk9O66wxWNr_V18iNVPN_PoA3mQBmC/view?usp=drive_link"),
      file("(Dicabut) PP No. 11 Tahun 2017 - Manajemen PNS", "https://drive.google.com/file/d/1Y0OwlSx54CWA3LeJR5yMOm5UOTaOcSko/view?usp=drive_link"),
    ],
  },
  {
    title: "Jaminan Pensiun & Jaminan Hari Tua",
    icon: "fa-hand-holding-heart",
    items: [
      sub("Penetapan Pensiun Pokok Pensiunan"),
      file("PP No. 8 Tahun 2024 - Penetapan Pensiun Pokok PNS & Janda/Duda", "https://drive.google.com/file/d/1mTnT7mcvaqR030rmX0JbBldw6NOqx089/view?usp=drive_link"),
      file("Peraturan BKN 2/2024 - Juknis Penetapan/Penyesuaian Pensiun", "https://drive.google.com/file/d/1_cJP1YP_zOo2pwHYMMKDoT20BpgcbzO_/view?usp=drive_link"),
      file("PP No. 25 Tahun 2013 - Penetapan Pensiun Pokok PNS", "https://drive.google.com/file/d/1qmBZFQSULNv3E1rQ9Zr1Ua4N3daXOa63/view?usp=drive_link"),

      sub("Perpanjangan Batas Usia Pensiun"),
      file("Perka BPS No. 49 Tahun 2012 - Perpanjangan BUP Eselon I & II", "https://drive.google.com/file/d/19n4sA2c2nVuL2G1XogmFFw9T3qSiAaIq/view?usp=drive_link"),
    ],
  },
  {
    title: "Indikator Kinerja Utama",
    icon: "fa-chart-line",
    items: [
      file("Peraturan Kepala BPS No. 38 Tahun 2020", "https://drive.google.com/file/d/1VF_lYIvLd2IEdfVz4amAEZvHnPdWwIAv/view?usp=drive_link"),
      file("Perka BPS No. 148 Tahun 2014 - IKU BPS", "https://drive.google.com/file/d/1GERcK0gm-UKlA_gQDK-WqnLrJSHbkBt8/view?usp=drive_link"),
      file("Perka BPS No. 11 Tahun 2011 - IKU BPS", "https://drive.google.com/file/d/1Fp1yxUk1WkPAl010QjsGZb2YnJt8bSPn/view?usp=drive_link"),
    ],
  },
  {
    title: "Disiplin Pegawai",
    icon: "fa-gavel",
    items: [
      sub("Disiplin PNS & Dasar Hukum"),
      file("Peraturan BKN No. 6 Tahun 2022 - Disiplin PNS", "https://drive.google.com/file/d/166IFonS2LoTqa9Xf0MFeakEbHK1dyMMS/view?usp=drive_link"),
      file("PP No. 94 Tahun 2021 - Disiplin PNS", "https://drive.google.com/file/d/1f2tIKNk6PSV6QI6Q-zJFHpa19uzcYZdJ/view?usp=drive_link"),
      file("(Dicabut) PP No. 53 Tahun 2010 - Disiplin PNS", "https://drive.google.com/file/d/1PbOQrGDet43vhxFINmmJsgVGiW6KuuEa/view?usp=drive_link"),

      sub("Disiplin PPPK & Pencegahan Judol"),
      file("Perka BPS No. 71 - Disiplin PPPK BPS", "https://drive.google.com/file/d/1qHX1LJkFL87W8rWud4b0_WJfiluVS8vI/view?usp=drive_link"),
      file("SE Menpan RB No. 5/2024 - Pencegahan Judol", "https://drive.google.com/file/d/1X9vcKsZVsyTHa_IJ9Q2GM_kuFy13Hy06/view?usp=drive_link", { icon: "fa-shield-alt", iconColor: "#2c3e50" }),

      sub("Kode Etik, Pakaian Kerja & Wewenang"),
      file("UU No. 20 Tahun 2023 - Kode Etik ASN", "https://drive.google.com/file/d/19i7gxqu27xUHyv1Li0zlieYaeNszAF2r/view?usp=drive_link", { icon: "fa-balance-scale", iconColor: "#7f8c8d" }),
      file("Perka BPS No. 7 Tahun 2013 - Kode Etik Pegawai", "https://drive.google.com/file/d/12KR9mihhhZN3Lp4McRxYX-3rQK8W9ezx/view?usp=drive_link"),
      file("Peraturan BPS No. 11 Tahun 2023 - Pakaian Kerja", "https://drive.google.com/file/d/1s9nwuWXGshCTI6_T_wtj73zFr_6EdoBT/view?usp=drive_link", { icon: "fa-tshirt", iconColor: "#2980b9" }),
      file("Perka BPS No. 55/2012 - Pejabat Penjatuh Hukdis", "https://drive.google.com/file/d/1ajSOZVVN4nhCRO-GsUZJcT7rNNlvF9fz/view?usp=drive_link", { icon: "fa-user-check", iconColor: "#c0392b" }),
    ],
  },
  {
    title: "Cuti ASN",
    icon: "fa-calendar-check",
    items: [
      file("Peraturan BKN No. 7 Tahun 2021 - Manajemen Cuti", "https://drive.google.com/file/d/1YzbCWU1nvqoAHE8Ad1TJ5BpKlyjbqjt2/view?usp=drive_link"),
      file("Peraturan BPS No. 6 Tahun 2020 - Cuti PNS", "https://drive.google.com/file/d/1FxLGp1T0a11G_-yJO4ynOfUssSjbny1Q/view?usp=drive_link"),
      file("Peraturan BKN No. 24 Tahun 2017 - Tata Cara Pemberian Cuti", "https://drive.google.com/file/d/1yunId3ndKhKPO8S_1yg6NN5MuNBbOZxO/view?usp=drive_link"),
    ],
  },
];

function FileCard({ item }: { item: FileEntry }) {
  const isPpt = item.fileType === "ppt";
  const defaultIcon = isPpt ? "fa-file-powerpoint" : "fa-file-pdf";
  const iconClass = item.icon || defaultIcon;
  const ctaLabel = item.cta || (isPpt ? "Lihat Materi Presentasi" : "Unduh Berkas PDF");
  const hasCustomColor = Boolean(item.iconColor);

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group/card flex items-center p-4 bg-slate-50 border border-slate-200 rounded-lg no-underline text-slate-800 transition-all hover:bg-[var(--blue-deep)] hover:text-white hover:-translate-y-1 hover:shadow-lg"
    >
      <i
        className={`fas ${iconClass} text-2xl mr-4 shrink-0 transition-colors ${
          hasCustomColor ? "" : isPpt ? "text-[#d24726]" : "text-red-500 group-hover/card:text-white"
        }`}
        style={hasCustomColor ? { color: item.iconColor } : undefined}
      />
      <div className="flex flex-col">
        <span className="font-semibold text-[15px] leading-snug">{item.title}</span>
        <span className="text-xs uppercase opacity-80 mt-1 tracking-wide">{ctaLabel}</span>
      </div>
    </a>
  );
}

export default function ManajemenAsnPage() {
  return (
    <div className="bg-[var(--bg-light)] px-4 py-10 md:px-6 md:py-14">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-2xl md:text-4xl font-extrabold uppercase tracking-wide text-[var(--blue-deep)] mb-3">
            Kumpulan Peraturan terkait Kepegawaian
          </h1>
          <div className="w-16 h-1 bg-[var(--orange-accent)] mx-auto rounded-full mb-4" />
          <p className="text-slate-500 text-sm md:text-base">
            Akses Terpusat Peraturan dan Pedoman Kepegawaian
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {sections.map((section) => (
            <details
              key={section.title}
              className="group bg-white rounded-xl border border-slate-200 shadow-sm open:shadow-lg open:border-l-4 open:border-l-[var(--blue-deep)] overflow-hidden transition-all"
            >
              <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-center justify-between gap-4 px-5 py-4 md:px-8 md:py-5 font-bold text-base md:text-xl text-[var(--blue-deep)] hover:bg-slate-50 transition-colors">
                <span className="flex items-center gap-3 md:gap-5">
                  <i className={`fas ${section.icon} text-xl md:text-2xl text-[var(--orange-accent)] w-8 text-center shrink-0`} />
                  {section.title}
                </span>
                <i className="fas fa-chevron-down text-slate-400 shrink-0 transition-transform group-open:rotate-180 group-open:text-[var(--blue-deep)]" />
              </summary>

              <div className="px-5 md:px-9 pt-1 pb-6 md:pb-8 border-t border-slate-100 grid grid-cols-1 md:[grid-template-columns:repeat(auto-fill,minmax(420px,1fr))] gap-3">
                {section.items.map((item, idx) => {
                  if (item.type === "header") {
                    return (
                      <div
                        key={idx}
                        className="col-span-full mt-3 mb-1 pb-1.5 border-b-2 border-[var(--orange-accent)] text-[var(--blue-deep)] font-extrabold flex items-center gap-2.5"
                      >
                        <i className={`fas ${item.icon}`} /> {item.text}
                      </div>
                    );
                  }
                  if (item.type === "subheader") {
                    return (
                      <div key={idx} className="col-span-full mt-3 mb-1 font-bold text-[var(--blue-deep)] text-[0.9em] opacity-80">
                        {item.text}
                      </div>
                    );
                  }
                  return <FileCard key={idx} item={item} />;
                })}
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
