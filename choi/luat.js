(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // fs.js
  var require_fs = __commonJS({
    "fs.js"(exports, module) {
      var F = globalThis.__o = globalThis.__o || {};
      var b = (p) => String(p).replace(/\\/g, "/").split("/").pop();
      var KHOA = "mvl-luu-1";
      module.exports = {
        readFileSync(p) {
          const k = b(p);
          if (k in F) return F[k];
          const D = globalThis.__duLieu;
          if (D && D[k] !== void 0) return JSON.stringify(D[k]);
          throw Error("khong co " + k);
        },
        existsSync(p) {
          const k = b(p);
          return k in F || !!(globalThis.__duLieu && k in globalThis.__duLieu);
        },
        writeFileSync(p, s) {
          F[b(p)] = String(s);
        },
        renameSync(a, c) {
          F[b(c)] = F[b(a)];
          delete F[b(a)];
          if (b(c) === "choithu.json") {
            globalThis.__luuLoi = 0;
            try {
              localStorage.setItem(KHOA, F[b(c)]);
            } catch (e) {
              globalThis.__luuLoi = 1;
            }
          }
        },
        copyFileSync(a, c) {
          F[b(c)] = F[b(a)];
        },
        mkdirSync() {
        },
        readdirSync() {
          return Object.keys(globalThis.__duLieu || {});
        },
        unlinkSync(p) {
          delete F[b(p)];
        },
        appendFileSync() {
        },
        statSync() {
          return { size: 0, mtime: /* @__PURE__ */ new Date() };
        }
      };
    }
  });

  // gio-vn.js
  var require_gio_vn = __commonJS({
    "gio-vn.js"(exports, module) {
      var LECH = 7 * 36e5;
      if (!globalThis.__gioVN) {
        globalThis.__tz = "UTC";
        const DateGoc = Date;
        class DateVN extends DateGoc {
          constructor(...a) {
            if (a.length === 0) super(DateGoc.now() + LECH);
            else super(...a);
          }
          static now() {
            return DateGoc.now() + LECH;
          }
        }
        globalThis.Date = DateVN;
        globalThis.__gioVN = { LECH, DateGoc };
      }
      module.exports = { LECH };
    }
  });

  // gio-ket.js
  var require_gio_ket = __commonJS({
    "gio-ket.js"(exports, module) {
      var P = 6e4;
      var NAC = 10 * P;
      var SAI = 15 * P;
      var LAN = 3;
      var chu = (t) => new Date(t).toISOString().slice(0, 19);
      var gio = (u) => Math.max(Date.now(), u.NLsv && u.NLsv.dinh || 0);
      function nhip(u, k) {
        const s = u.NLsv, now = Date.now();
        if (!s.dinh) {
          s.dinh = now;
          keo(u, now, k);
          return now;
        }
        if (now >= s.dinh + NAC) s.dinh = now;
        else if (now < s.dinh - SAI && (s.haKy !== s.ky || s.dinh - s.ha <= SAI && (s.lan || 1) < LAN)) {
          s.lan = s.haKy === s.ky ? (s.lan || 1) + 1 : 1;
          s.haKy = s.ky;
          s.ha = s.dinh = now;
          keo(u, now, k);
        }
        return gio(u);
      }
      module.exports = { gio, nhip };
      function keo(u, now, k) {
        const so = (o, f, xa = 0) => {
          if (o && o[f] > now + xa) o[f] = now + xa;
        };
        const ngay = (o, f, xa = 0) => {
          if (o && o[f] && Date.parse(o[f] + "Z") > now + xa + 1e3) o[f] = chu(now + xa);
        };
        const g = u.Gamer || {};
        if (u.BKsv2) {
          so(u.BKsv2.giu, "Tu");
          so(u.BKsv2.giu, "Thu");
        }
        so(u.LDsv2, "hoi");
        so(u.GiaTriThoiGian, "TLms");
        if (u.SMsv2) {
          so(u.SMsv2, "lap");
          for (const x of u.SMsv2.L || []) {
            so(x, "Luc");
            if (x.Xong && k.smGiay) so(x, "Xong", k.smGiay(x.Ma, x.Cap + 1) * 1e3);
          }
        }
        const lm = u.LienMinh, L = u.LMsv && u.LMsv.lua;
        if (lm) {
          const cu = lm.DotLuaTraiTime;
          ngay(lm, "DotLuaTraiTime");
          if (L) {
            if (L.dot === cu) L.dot = lm.DotLuaTraiTime;
            ngay(L, "NextTimeGetExp", 7e3);
            ngay(L, "NextTimeThoiLuaFree", P);
            ngay(L, "NextTimeThoiLuaKNB", 6e3);
          }
        }
        for (const x of g.KyNgoCaoNhan || []) ngay(x, "Time", (10 + 10 * (x.Loai | 0)) * P);
        for (const x of g.KyNgoBanDo || []) ngay(x, "Time", 120 * P);
        for (const x of g.KyNgoBangHuu || []) ngay(x, "Time", 120 * P);
        for (const x of [...g.KyNgoThuongNhan || [], ...g.KyNgoTyThi || []]) ngay(x, "GioDi", 120 * P);
        so(u.LKsv, "kc");
        ngay(u.LuanKiem, "LastTimeGetDiem");
        if (u.DNsv) {
          so(u.DNsv, "start", k.dnHoi);
          so(u.DNsv, "next", k.dnCd);
          for (const i in u.DNsv.botT || {}) so(u.DNsv.botT, i);
        }
        if (u.BBsv) {
          for (const x of u.BBsv.tl || []) so(x, "luc");
          for (const i in u.BBsv.t || {}) so(u.BBsv.t, i);
        }
      }
    }
  });

  // ngay-luot.js
  var require_ngay_luot = __commonJS({
    "ngay-luot.js"(exports, module) {
      module.exports = (u) => {
        const t = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
        let s = u.NLsv;
        if (!s || !s.ky || !Array.isArray(s.da)) {
          const d = u.NGsv || t;
          s = u.NLsv = { ky: d, cuoi: d, da: [d] };
        }
        if (t !== s.cuoi) {
          if (t > s.cuoi && !s.da.includes(t)) {
            s.ky = t;
            s.da.push(t);
            if (s.da.length > 400) s.da.shift();
          }
          s.cuoi = t;
        }
        return s.ky;
      };
    }
  });

  // path.js
  var require_path = __commonJS({
    "path.js"(exports, module) {
      var join = (...a) => a.join("/");
      module.exports = { join, dirname: (p) => String(p).split("/").slice(0, -1).join("/"), basename: (p) => String(p).split("/").pop() };
    }
  });

  // vc_effects.js
  var require_vc_effects = __commonJS({
    "vc_effects.js"(exports, module) {
      var E = {
        CHOANG: 1,
        DINH_THAN: 2,
        XUAT_HUYET: 3,
        TRUNG_DOC: 4,
        PHONG_CHIEU: 5,
        SUY_NHUOC: 6,
        TRIET_PHONG: 7,
        TAU_HOA: 8,
        PHE_THU_PHAP: 13,
        THU_HUT: 15,
        TANG_CONG: 16,
        PHUC_HOI_HP: 17,
        PHUC_HOI_MP: 18,
        BA_THE: 37,
        HO_THE: 39,
        AM_HAN: 43,
        DOAT_MENH: 44,
        DIEM_HUYET: 52,
        CUONG_HOA: 54,
        KHANG_SAT_THUONG_VC: 60,
        TANG_THU: 61,
        LANG_BA: 25
      };
      var DISABLE = /* @__PURE__ */ new Set([E.CHOANG, E.DINH_THAN, E.THU_HUT, E.DIEM_HUYET]);
      var num = (s) => parseFloat(s.replace(",", "."));
      function parse(code, c, level = 10) {
        const t = (c.Mota2 || "").replace(/\[[0-9a-f-]+\]/g, "");
        const scale = (c.ChiSo_1 || 0) + (c.TangTruong_1 || 0) * (level - 1);
        const spec = { hit: [], self: [], team: [], foes: [], heal: null };
        const chanceM = t.match(/tỉ lệ (\d+(?:[.,]\d+)?)%/i);
        const chance = chanceM && !/bạo kích/i.test(t.slice(Math.max(0, chanceM.index - 5), chanceM.index + 30)) ? num(chanceM[1]) : 100;
        const durM = t.match(/(\d+(?:[.,]\d+)?)\s?s\b/);
        const dur = durM ? num(durM[1]) : 4;
        const pct = (re) => {
          const m = t.match(re);
          return m ? num(m[1]) : 0;
        };
        const add = (type, val = 0, where = "hit", ch = chance, d = dur) => spec[where].push({ type, chance: ch, dur: d, val });
        if (c.CongKichStr !== "PHU_TRO") {
          if (/Choáng/.test(t)) add(E.CHOANG);
          if (/Định Thân/.test(t)) add(E.DINH_THAN);
          if (/Điểm Huyệt/.test(t)) add(E.DIEM_HUYET);
          if (/Thu hút/i.test(t) && !/bản thân nhận trạng thái Thu Hút/.test(t)) add(E.THU_HUT);
          if (/phong chiêu/i.test(t) || /tước binh khí/.test(t)) add(E.PHONG_CHIEU);
          if (/Xuất Huyết|mất máu/i.test(t)) add(E.XUAT_HUYET, pct(/(\d+(?:[.,]\d+)?)% sát thương/) || 5);
          if (/Trúng Độc/.test(t)) add(E.TRUNG_DOC, pct(/(\d+(?:[.,]\d+)?)% sát thương/) || 5);
          if (/Tẩu Hỏa/.test(t)) add(E.TAU_HOA, pct(/(\d+(?:[.,]\d+)?)% sát thương/) || 15);
          if (/Suy Nhược|giảm \d+% Công|mất \d+% Công/.test(t)) add(E.SUY_NHUOC, pct(/(\d+)% Công/) || 20);
          if (/giảm \d+% (t|T)hủ/.test(t)) add(E.TRIET_PHONG, pct(/(\d+)% [tT]hủ/) || 15);
          if (/Phế Thủ Pháp|Tốc [Đđ]ộ [Đđ]ánh|tốc độ tấn công/.test(t)) add(E.PHE_THU_PHAP, pct(/(\d+)% Tốc [Đđ]ộ [Đđ]ánh/) || 20);
          if (/Âm Hàn/.test(t)) add(E.AM_HAN);
          if (/Đoạt Mệnh/.test(t)) add(E.DOAT_MENH, 6);
          if (/Bá Thể/.test(t)) add(E.BA_THE, 0, "self", 100, 3);
          if (/kháng 70% sát thương/i.test(t)) add(E.KHANG_SAT_THUONG_VC, 70, "self", 100, dur);
          if (/Công của bản thân tăng/.test(t)) add(E.TANG_CONG, c.Parameter_1 || 6, "self", 100, c.Parameter_2 || 6);
          if (/né tránh thêm|tỉ lệ né tránh/.test(t)) add(E.LANG_BA, 20, /đồng đội/.test(t) ? "team" : "self", 100, dur);
        } else if (/^VC_PET_/.test(code)) {
          const v = scale || 10;
          if (/Thủ cho toàn đội/.test(t)) add(E.TANG_THU, v, "team", 100, 15);
          else if (/Công cho toàn đội/.test(t)) add(E.TANG_CONG, v, "team", 100, 15);
          else if (/Máu tối đa cho toàn đội/.test(t)) add(E.HO_THE, v, "team", 100, 15);
          else if (/Nội Lực tối đa/.test(t)) add(E.PHUC_HOI_MP, v, "team", 100, 15);
          else if (/Né cho toàn đội/.test(t)) add(E.LANG_BA, v, "team", 100, 15);
          else if (/Giảm .*Công toàn bộ kẻ địch/.test(t)) add(E.SUY_NHUOC, v, "foes", 100, 15);
          else if (/Giảm .*Máu tối đa toàn bộ kẻ địch/.test(t)) add(E.TRIET_PHONG, v, "foes", 100, 15);
        } else if (c.LoaiSetting === "Alies" || /hồi|Hồi/.test(t)) {
          spec.heal = { hp: scale || 2, mp: /Nội [Ll]ực/.test(t) ? c.ChiSo_2 || 1 : 0 };
          add(E.PHUC_HOI_HP, 0, "team", 100, 2);
        } else if (/bạo kích/.test(t)) {
          add(E.CUONG_HOA, scale || 20, "self", 100, c.Parameter_2 || 4);
        } else {
          add(E.TANG_CONG, scale || 20, "self", 100, c.Parameter_1 || 4);
        }
        return spec;
      }
      module.exports = { parse, E, DISABLE };
      if (false) {
        const cfg = {};
        for (const [k, c] of Object.entries(cfg)) if (c.LoaiSach === "CHIEU_THUC")
          console.log(k.padEnd(30), c.CongKichStr.padEnd(8), JSON.stringify(parse(k, c)));
      }
    }
  });

  // passive.js
  var require_passive = __commonJS({
    "passive.js"(exports, module) {
      var num = (s) => parseFloat(String(s).replace(",", "."));
      function statOf(after, before) {
        const a = after.toLowerCase(), b = before.toLowerCase();
        if (/sát thương võ công phải nhận/.test(a) || /giảm\s*$/.test(b) && /sát thương võ công/.test(a)) return "redVC";
        if (/giảm\s*$/.test(b) && /sát thương/.test(a)) return "redAll";
        if (/^\s*tỉ lệ kháng chưởng/.test(a)) return "block";
        if (/bạo kích/.test(b + a.slice(0, 30)) && /lần/.test(a.slice(0, 6))) return "critX";
        if (/^\s*gây ra sát thương bạo kích|bạo kích/.test(a.slice(0, 30))) return "crit";
        if (/sát thương bằng\s*$/.test(b) || /phản chấn/.test(b.slice(-60))) return "reflect";
        if (/^\s*tốc độ tấn công|^\s*tốc độ đánh/.test(a)) return "as";
        if (/^\s*tốc độ di chuyển|^\s*tốc độ chạy/.test(a)) return "ms";
        if (/^\s*(nội lực phục hồi|nội lực hồi)/.test(a)) return "mpReg";
        if (/^\s*(máu phục hồi|máu hồi phục)/.test(a)) return "hpReg";
        if (/^\s*(thủ|phòng)/.test(a)) return "thu";
        if (/^\s*(công|sức tấn công)/.test(a)) return "cong";
        if (/^\s*(lượng máu|máu)/.test(a)) return "hp";
        if (/^\s*nội lực/.test(a)) return "mp";
        if (/^\s*né/.test(a)) return "ne";
        return null;
      }
      function stats(c, level) {
        const out = {};
        const t = (c.Mota1 || "").replace(/\[[0-9a-f-]+\]/g, "");
        const re = /\{(\d)\}(%?)/g;
        let m;
        while (m = re.exec(t)) {
          const i = +m[1] + 1;
          const v = (c["ChiSo_" + i] || 0) + (c["TangTruong_" + i] || 0) * (level - 1);
          let k = statOf(t.slice(m.index + m[0].length, m.index + m[0].length + 50), t.slice(Math.max(0, m.index - 60), m.index));
          if (k === "critX" && !m[2]) {
            out.critX = Math.max(out.critX || 0, v);
            continue;
          }
          if (k === "critX") k = "crit";
          if (k) out[k] = (out[k] || 0) + v;
        }
        const cm = t.match(/tỉ lệ (\d+(?:\.\d+)?)% gây ra sát thương bạo kích/);
        if (cm) out.crit = (out.crit || 0) + num(cm[1]);
        return out;
      }
      function traits(c) {
        const t = (c.Mota2 || "").replace(/\n/g, " ");
        const T = {};
        const rule = (name, re) => {
          const m = t.match(re);
          if (m) T[name] = m.slice(1).map(num);
        };
        rule("bachCot", /Mỗi ([\d.]+)% Máu mất đi đem lại cho người luyện ([\d.]+)% Công và ([\d.]+)% Tốc độ tấn công/);
        rule("stackHurt", /Mỗi lần bị đánh, gia tăng ([\d.]+)% Thủ.*?xếp chồng (\d+) lần.*?duy trì ([\d.]+)s/);
        rule("stackHurt2", /Mỗi lần bị tấn công, gia tăng ([\d.]+)% Thủ trong ([\d.]+)s, chồng lên (\d+) lần/);
        rule("congTheoNoi", /Gia tăng công kích theo ([\d.]+)% Nội lực tối đa/);
        rule("satKhi", /Máu bản thân xuống dưới ([\d.]+)%, Sát thương tăng ([\d.]+)%, có tỉ lệ ([\d.]+)% Bạo kích x([\d.]+)/);
        rule("revive", /tỉ lệ ([\d.]+)% hồi sinh, Máu về ([\d.]+)%/);
        rule("tuLa", /giảm ([\d.]+)% thời gian chờ của võ công, tiêu hao nội lực giảm ([\d.]+)%, tăng ([\d.]+)% sát thương/);
        rule("stunBack", /bị tấn công có tỉ lệ ([\d.]+)% kích hoạt Lạc Nhạn.*?choáng ([\d.]+)s/);
        rule("burnMp", /tấn công đều có tỉ lệ ([\d.]+)% khiến kẻ trúng đòn hao tổn ([\d.]+)% nội lực tối đa/);
        rule("lifesteal", /hồi máu theo ([\d.]+)% sát thương mình gây ra/);
        rule("redVC", /Giảm ([\d.]+)% sát thương phải nhận đến từ võ công|giảm ([\d.]+)% sát thương đến từ võ công/);
        rule("redAll", /Giảm ([\d.]+)% sát thương phải nhận khi bị tấn công/);
        rule("reflectAll", /nhận lại sát thương bằng ([\d.]+)% lượng máu mình mất đi/);
        rule("healDodge", /né thành công thì được phục hồi lại ([\d.]+)% [mM]áu(?: và ([\d.]+)% nội lực)?/);
        rule("stunHit", /Mỗi lần công kích (?:đều )?có tỉ lệ ([\d.]+)% khiến (?:kẻ địch|đối thủ) Choáng ([\d.]+)s/);
        rule("multiCC", /Mỗi lần tấn công có tỉ lệ ([\d.]+)% khiến địch bị Choáng ([\d.]+)s/);
        rule("baThe", /tỉ lệ ([\d.]+)% nhận được đồng thời Bá Thể và Hộ Thể trong ([\d.]+)s, mỗi ([\d.]+)s/);
        rule("badDur", /Gia tăng ([\d.]+)% thời gian gây hiệu ứng xấu|Tăng ([\d.]+)% thời gian gây hiệu ứng xấu/);
        rule("killHeal", /kết liễu (\d+) kẻ địch, bản thân được phục hồi ([\d.]+)% máu tối đa/);
        rule("diemHuyetBack", /Khi bị tấn công có tỉ lệ ([\d.]+)% điểm huyệt kẻ địch.*?trong ([\d.]+)s/);
        rule("freeMp", /tỉ lệ ([\d.]+)% bỏ qua tiêu hao Nội lực/);
        rule("dienCuong", /tỉ lệ ([\d.]+)% rơi vào trạng thái Điên Cuồng, đánh thường sẽ tăng sát thương theo ([\d.]+)% Máu tối đa/);
        rule("dinhThanVC", /tấn công bằng võ công đều có tỉ lệ ([\d.]+)% Định Thân kẻ địch trong ([\d.]+)s/);
        rule("docDmg", /Sát thương trúng độc tăng ([\d.]+)%/);
        rule("banhCo", /tỉ lệ kích phát Băng Cơ Ngọc Cốt, loại bỏ trạng thái xấu trên người, sát thương tăng ([\d.]+)% trong ([\d.]+)s. Mỗi ([\d.]+)s/);
        rule("thienMa", /Máu bản thân dưới ([\d.]+)%, kích hoạt Thiên Ma Khí, hút máu theo ([\d.]+)% sát thương/);
        rule("dodgeLow", /Máu bản thân dưới ([\d.]+)%, (?:nhân vật )?có tỉ lệ ([\d.]+)% né đòn/);
        rule("dodgeReflect", /Khi né tránh có thể phản chấn lại địch thủ với ([\d.]+)% sức tấn công/);
        rule("baTheLow", /Máu dưới ([\d.]+)% kích hoạt Bá thể.*?Thủ tăng ([\d.]+)%/);
        rule("thuWhenBad", /khi bị các hiệu ứng xấu, Thủ tăng ([\d.]+)%/);
        rule("execute", /Máu địch nhỏ hơn ([\d.]+)%, nhân vật có tỉ lệ ([\d.]+)% ra đòn x([\d.]+)/);
        rule("rage", /Mỗi lần nhận sát thương, nhận hiệu ứng tăng ([\d.]+)% Tốc độ đánh và ([\d.]+)% tốc độ chạy, có thể chồng lên (\d+) lần/);
        rule("cdProc", /Mỗi lần dùng võ công có tỉ lệ ([\d.]+)% giảm ([\d.]+)% thời gian chờ/);
        rule("counter", /bị tấn công, bản thân có tỉ lệ ([\d.]+)% phản công lại quân địch bằng (\d+) cú đánh/);
        rule("missAS", /Mỗi lần đánh trượt, bản thân có tỉ lệ ([\d.]+)% gia tăng ([\d.]+)% tốc độ tấn công trong ([\d.]+)s, mỗi ([\d.]+)s/);
        rule("mpOnHurt", /bị tấn công, bản thân có tỉ lệ ([\d.]+)% phục hồi lại nội lực dựa theo ([\d.]+)% sát thương/);
        rule("neProc", /bị tấn công, bản thân có tỉ lệ ([\d.]+)% kích phát tiềm năng, né tăng ([\d.]+)% trong ([\d.]+)s, mỗi ([\d.]+)s/);
        rule("evade", /bị tấn công, bản thân có tỉ lệ ([\d.]+)% né tránh, không nhận sát thương, mỗi ([\d.]+)s/);
        rule("cuongHoa", /Mỗi ([\d.]+)s, bản thân được cường hóa trong ([\d.]+)s, giảm ([\d.]+)% sát thương phải nhận/);
        rule("blockDebuff", /Mỗi lần kháng chưởng, bản thân có tỉ lệ ([\d.]+)% khiến kẻ địch quanh người mất ([\d.]+)% Công trong ([\d.]+)s, mỗi ([\d.]+)s/);
        rule("phongSuong", /tỉ lệ ([\d.]+)% nhận được hiệu ứng Phong Sương trong ([\d.]+)s, mỗi đòn tấn công đều khiến kẻ địch nhận sát thương bằng ([\d.]+)% máu tối đa của bản thân, mỗi ([\d.]+)s/);
        rule("thuanBo", /Máu bản thân lớn hơn ([\d.]+)%, kích hoạt Thuấn Bộ, giảm ([\d.]+)% thời gian dính các hiệu ứng xấu/);
        rule("mpLow", /Nội lực nhỏ hơn ([\d.]+)%, bị tấn công thì hồi phục lại ([\d.]+)% Nội lực/);
        rule("allyDeathAS", /Mỗi đồng đội thiệt mạng, tăng ([\d.]+)% Tốc độ tấn công/);
        rule("equalDodge", /Khi quân số 2 bên cân bằng, bản thân có tỉ lệ ([\d.]+)% né tránh, Thủ giảm ([\d.]+)%/);
        rule("critLow", /Khi Máu bản thân dưới ([\d.]+)%, mỗi lần sử dụng võ công đều có tỉ lệ ([\d.]+)% gây ra sát thương x([\d.]+)/);
        rule("cdLow", /Khi Máu bản thân dưới ([\d.]+)%, thời gian chờ và nội lực tiêu hao của võ công giảm ([\d.]+)%/);
        rule("allyHealVC", /đồng đội quanh người có tỉ lệ ([\d.]+)% được hồi máu theo ([\d.]+)% sát thương/);
        rule("healToDmg", /([\d.]+)% lượng máu được hồi lại sẽ trở thành sát thương/);
        rule("reflectCC", /tỉ lệ ([\d.]+)% phản ngược lại Choáng/);
        rule("copySkill", /có tỉ lệ ([\d.]+)% học lỏm/);
        rule("mpShield", /([\d.]+)% sát thương nhận được trừ vào Nội Lực.*?Nội Lực\/Sát thương: ([\d.]+)/);
        rule("mpRegLow", /Khi Máu bản thân dưới ([\d.]+)%, Nội Lực phục hồi tăng ([\d.]+)%/);
        for (const k of Object.keys(T)) T[k] = T[k].filter((x) => !Number.isNaN(x));
        return T;
      }
      function build(list, cfg) {
        const st = {}, tr = {};
        for (const { code, level } of list) {
          const c = cfg[code];
          if (!c || c.LoaiSach !== "NOI_CONG" && c.LoaiSach !== "BO_PHAP") continue;
          for (const [k, v] of Object.entries(stats(c, level || 1))) st[k] = k === "critX" ? Math.max(st[k] || 0, v) : (st[k] || 0) + v;
          Object.assign(tr, traits(c));
        }
        return { st, tr };
      }
      module.exports = { stats, traits, build };
      if (false) {
        const cfg = {};
        let noSt = [], noTr = [];
        for (const [k, c] of Object.entries(cfg)) if (c.LoaiSach === "NOI_CONG" || c.LoaiSach === "BO_PHAP") {
          const s = stats(c, 10), t = traits(c);
          if (!Object.keys(s).length) noSt.push(k);
          if (!Object.keys(t).length && (c.Mota2 || "").trim().length > 5) noTr.push(k);
          if (process.argv[2] === "v") console.log(k.padEnd(32), JSON.stringify(s), JSON.stringify(t));
        }
        console.log("khong chi so:", noSt.length, noSt.join(" "));
        console.log("khong dac tinh:", noTr.length, noTr.join(" "));
      }
    }
  });

  // battle.js
  var require_battle = __commonJS({
    "battle.js"(exports, module) {
      var S = { IDLE: 1, ATTACK_THUONG: 2, ATTACK_SKILL: 3, CAST_SKILL: 4, MOVE: 5, DEAD: 6, CHOANG: 7, DINH_THAN: 8, SONG_LAI: 9 };
      var fs = require_fs();
      var path = require_path();
      var CFG_VC = JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_vocong.json"), "utf8"));
      var CFG_TB = JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_trangbi.json"), "utf8"));
      var CFG_NV = JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_nhanvat.json"), "utf8"));
      var animVK = (h, vk) => {
        const nv = CFG_NV[h.Costume || h.Name] || CFG_NV[h.Name] || {};
        const a = (CFG_TB[vk] || {}).Anim || "NV_BaoTay";
        return a + ((h.Sex ?? nv.Sex) === 1 ? "_F" : "");
      };
      var VCT = JSON.parse(fs.readFileSync(path.join("S:/", "data", "enum_vctype.json"), "utf8"));
      var { parse: parseEff, E: E0, DISABLE } = require_vc_effects();
      var passive = require_passive();
      var E = {
        ...E0,
        BACH_COT_PHU_THE: 19,
        THAI_CUC_KHI: 20,
        SAT_KHI: 22,
        THIEN_MA_KHI: 24,
        THUAN_BO: 38,
        HAP_TINH: 47,
        BANG_CO_NGOC_COT: 49,
        TAM_MA: 51,
        TANG_TOC: 53,
        PHONG_SUONG: 58,
        PHONG_THAN_PHAP: 10,
        VAN_KIEM: 66
      };
      var HARMFUL = /* @__PURE__ */ new Set([
        10,
        66,
        E.CHOANG,
        E.DINH_THAN,
        E.XUAT_HUYET,
        E.TRUNG_DOC,
        E.PHONG_CHIEU,
        E.SUY_NHUOC,
        E.TRIET_PHONG,
        E.TAU_HOA,
        E.PHE_THU_PHAP,
        E.THU_HUT,
        E.AM_HAN,
        E.DOAT_MENH,
        E.DIEM_HUYET
      ]);
      var DT = 0.1;
      var BASIC_MUL = 0.8;
      var MOVE_GAP = 0.4;
      var MAX_T = 90;
      var R = (x) => Math.round(x * 100) / 100;
      var roll = (p) => Math.random() * 100 < p;
      var SPAWN_X = 2.4;
      var SPAWN_Z = 1.4;
      var SEP = 2.2;
      var DMG_MUL = 1;
      var AOE_K = 1.1;
      var CC_IMM = 2;
      var HEAL_MUL = 1;
      var RED_CAP = 60;
      var NE_CAP = 45;
      var HO_THE_RED = 20;
      var MP_SHIELD_DIV = 9;
      var CONG_K = 1.5;
      var TOC_VK = { NV_BaoTay: 1.2, NV_AmKhi: 1.4, NV_ButTieu: 1.35, NV_ConBong: 1.6, NV_Dao: 1.5, NV_Hoan: 1.4, NV_Kiem: 1.3, NV_Phien: 1.3, NV_PhuRiu: 1.75, NV_Thuong: 1.6 };
      var clamp = (a, b, x) => Math.min(b, Math.max(a, x));
      var MIN_AS = 0.4;
      var TOC_TRAN = 0.85;
      function tocDanh(u, asBuff = 0) {
        const nv = CFG_NV[u.Name] || {}, vk = u.VKLap ? CFG_TB[u.VK] : null;
        let g = vk ? (TOC_VK[vk.Anim] || 1.2) * (1 - 0.03 * Math.max(0, (vk.Hang || 1) - 1)) : 1.2;
        const bas = u.BAS || nv.BAS;
        if (bas > 0) g *= bas / 1.5;
        const tt = (nv.MenhTT || 0) + (nv.NgoaiTT || 0) + (nv.ThanPhapTT || 0) + (nv.NoiTT || 0);
        if (tt > 0) g *= clamp(0.8, 1.2, 1 - 1.5 * ((nv.ThanPhapTT || 0) / tt - 0.25));
        const m = u.Menh || 0, n = u.Ngoai || 0, t = u.ThanPhap || 0, k = u.Noi || 0, T = m + n + t + k;
        const hs = T > 0 ? clamp(0.6, 1.6, 1 + (m / T - 0.25) * 2 - (n / T - 0.25) * 1.2 - (t / T - 0.25) * 0.5) : 1;
        const ias = 0.6 * Math.sqrt(Math.max(0, t)) * Math.max(0, 1 + asBuff / 100);
        return Math.max(MIN_AS, g * hs / (1 + ias / 120)) * TOC_TRAN;
      }
      function stats(u) {
        return {
          HPMax: 8 * u.Menh,
          Cong: CONG_K * u.Ngoai,
          Thu: u.ThanPhap,
          MPMax: 8 * u.Noi,
          AS: tocDanh(u),
          MS: (u.BMS || 300) / 100,
          Range: ((CFG_TB[u.VK || u.VuKhiMacDinh] || {}).Range || u.Range || 200) / 100
          // tam danh theo vu khi (am khi 600, thuong 350...), cfg nhan vat deu 200
        };
      }
      function simulate(team1, team2, opt = {}) {
        const heroes = [];
        const khi = [opt.khiThe1 || 0, opt.khiThe2 || 0], RA = 4;
        const add = (u, teamId, thu) => {
          const st = stats(u);
          const p = passive.build(u.Passives || [], CFG_VC);
          const ps = p.st;
          for (const [k, v] of Object.entries(u.DuyenPs || {})) ps[k] = (ps[k] || 0) + v;
          for (const [k, v] of Object.entries(u.TbPs || {})) ps[k] = (ps[k] || 0) + v;
          for (const [k, v] of Object.entries(u.TbTr || {})) if (!p.tr[k] || p.tr[k][0] < v[0]) p.tr[k] = v;
          st.HPMax *= 1 + (ps.hp || 0) / 100;
          st.MPMax *= 1 + (ps.mp || 0) / 100;
          st.Cong *= 1 + (ps.cong || 0) / 100;
          st.Thu *= 1 + (ps.thu || 0) / 100;
          st.AS = tocDanh(u, ps.as || 0);
          st.MS *= 1 + (ps.ms || 0) / 100;
          st.HPReg = (u.Menh || 0) / 13.5 * (1 + (ps.hpReg || 0) / 100);
          st.MPReg = (u.Noi || 0) / 10 * (1 + (ps.mpReg || 0) / 100);
          const side = teamId === 1 ? 1 : -1;
          const sks = [[u.Skill, u.SkillLevel], [u.SkillGoc, u.SkillGocLevel]].filter(([k], i, a) => k && CFG_VC[k] && a.findIndex((x) => x[0] === k) === i).map(([k, lv], i) => ({ code: k, c: CFG_VC[k], level: lv || 10, cd: (CFG_VC[k].Cooldown ?? 8) * (khi[teamId - 1] > khi[2 - teamId] ? 0.5 : 1), luc: i - 2, eff: parseEff(k, CFG_VC[k], lv || 10) }));
          const sk = sks[0] || null;
          heroes.push({
            ...u,
            ...st,
            base: { ...st },
            TeamID: teamId,
            HP: st.HPMax,
            MP: st.MPMax * (thu < 4 ? 0.1 : thu < 6 ? 0.2 : 0.3),
            du: thu >= RA,
            thu,
            X: u.BX ?? ((u.PosY ?? 2) - 2) * SPAWN_X,
            Z: side * (u.BZ ?? 3 + (u.PosX || 0) * SPAWN_Z),
            // BX/BZ: vi tri tu tran hinh
            cd: 0,
            dead: false,
            sk,
            sks,
            effs: [],
            shown: {},
            ps,
            tr: p.tr,
            icd: {},
            revived: false,
            once: {}
          });
        };
        team1.forEach((u, i) => add(u, 1, i));
        team2.forEach((u, i) => add(u, 2, i));
        const CT_NAMES = [
          "TAN_CONG_CHU_DONG_GAN_NHAT",
          "TAN_CONG_CHU_DONG_SINH_LUC_MIN",
          "TAN_CONG_CHU_DONG_SINH_LUC_MAX",
          "TAN_CONG_CHU_DONG_CONG_MIN",
          "TAN_CONG_CHU_DONG_CONG_MAX",
          "TAN_CONG_CHU_DONG_THAN_PHAP_MIN",
          "TAN_CONG_CHU_DONG_THAN_PHAP_MAX",
          "TAN_CONG_CHU_DONG_NOI_MIN",
          "TAN_CONG_CHU_DONG_NOI_MAX"
        ];
        for (const tid of [1, 2]) heroes.filter((h) => h.TeamID === tid).forEach((h, i) => {
          const tt = h.TrangThai || {}, ai = h.AI || {};
          let n = tt.ChienThuat;
          if (n == null && ai.ChienThuatStr) {
            const s = ai.ChienThuatStr.trim();
            n = s === "BAO_VE" ? 18 : CT_NAMES.indexOf(s.replace("BI_DONG", "CHU_DONG")) + (s.includes("BI_DONG") ? 9 : 0);
          }
          if (!(n >= 0 && n <= 20)) n = 0;
          for (const s of h.sks) {
            const c = (h.VCSettings || []).find((v) => v.Type === (VCT[s.code] || -1));
            s.vcs = c && c.Parameter;
          }
          h.vcs = h.sk && h.sk.vcs;
          h.slot = i;
          h.ct = { n, bao: tt.BaoVeDongDoi ?? ai.BaoVeDongDoi ?? 0, slots: tt.TanCongSlotList || [0, 1, 2, 3] };
        });
        for (const h of heroes) if (h.du) h.Z = h.TeamID === 1 ? 6.4 : -6.4;
        const spawn = heroes.map((h) => ({
          DuBi: h.du,
          HID: h.HID,
          Name: h.Name,
          PosX: R(h.X),
          PosZ: R(h.Z),
          Costume: h.Costume && h.Costume !== h.Name ? h.Costume : "",
          // client: Costume co gia tri thi nap Costumes/<Costume>, trong thi NhanVat/<Name>; sai thi ve model mac dinh Ly Tam Hoan ORI: h.TeamID === 1 ? 180 : 0,
          HP: R(h.HP),
          HPMax: R(h.HPMax),
          HPReg: R(h.HPReg),
          MPMax: R(h.MPMax),
          MP: R(h.MP),
          MPReg: R(h.MPReg),
          AS: R(h.AS),
          MS: R(h.MS),
          Cong: R(h.Cong / CONG_K),
          Thu: R(h.Thu),
          VK: h.VK || h.VuKhiMacDinh || "",
          VKLevel: 1,
          AnimVK: animVK(h, h.VK || h.VuKhiMacDinh),
          TeamID: h.TeamID - 1,
          State: S.IDLE,
          Type: h.SpawnType || 0,
          VCList: [.../* @__PURE__ */ new Set([...h.VCList || [], ...h.sks.map((s) => s.code)])].map((c) => VCT[c] || 0),
          // client chi nap clip chieu (FX/Anim/skill) co trong VCList: phai co ca chieu mac dinh dang dung
          TyLeModel: 1,
          DHPri: true,
          ChoXemChiSo: true
        }));
        const states = [];
        const dmgTotal = { 1: 0, 2: 0 };
        const stat = {};
        {
          const n = heroes.filter((h) => h.sks.some((s) => s.vcs)).length;
          if (n) stat.vc_thietLap = n;
        }
        const hit = (k) => {
          stat[k] = (stat[k] || 0) + 1;
        };
        let t = 0, huId = 0, healTotal = 0;
        const alive = (tid) => heroes.filter((h) => !h.dead && !h.du && h.TeamID === tid);
        const conQuan = (tid) => heroes.some((h) => !h.dead && h.TeamID === tid);
        const vaoThay = () => {
          for (const tid of [1, 2]) for (let n = alive(tid).length; n < RA; n++) {
            const h = heroes.find((x) => x.du && x.TeamID === tid);
            if (!h) break;
            h.du = false;
            h.cd = 0.4;
            hit("duBiVao");
            recalc(h);
            states.push({ T: R(t), VaoTran: { HID: h.HID, MP: R(h.MP) }, SD: { HID: h.HID, S: S.IDLE, ...pos(h) } });
          }
        };
        const enemiesOf = (h) => alive(h.TeamID === 1 ? 2 : 1);
        const has = (h, type) => h.effs.some((e) => e.type === type);
        const sum = (h, type) => h.effs.filter((e) => e.type === type).reduce((a, e) => a + e.val, 0);
        const pos = (h) => ({ X: R(h.X), Z: R(h.Z) });
        const hpPct = (h) => h.HP / h.HPMax * 100;
        const ready = (h, k, cd) => {
          if ((h.icd[k] || -99) > t) return false;
          h.icd[k] = t + cd;
          return true;
        };
        function recalc(h, at) {
          const b = h.base, tr = h.tr;
          let congPct = sum(h, E.TANG_CONG) - sum(h, E.SUY_NHUOC), asPct = 0, thuPct = sum(h, E.TANG_THU) - sum(h, E.TRIET_PHONG);
          if (tr.bachCot) {
            const lost = 100 - hpPct(h);
            congPct += lost / tr.bachCot[0] * tr.bachCot[1];
            asPct += lost / tr.bachCot[0] * tr.bachCot[2];
          }
          asPct += sum(h, E.TANG_TOC);
          if (tr.thuWhenBad && h.effs.some((e) => HARMFUL.has(e.type))) thuPct += tr.thuWhenBad[0];
          if (tr.equalDodge && alive(1).length === alive(2).length) thuPct -= tr.equalDodge[1];
          let cong = b.Cong * Math.max(0.1, 1 + congPct / 100);
          if (tr.congTheoNoi && h.MP >= h.MPMax * 0.2) cong += h.MPMax * tr.congTheoNoi[0] / 100;
          h.Cong = cong;
          h.Thu = b.Thu * Math.max(0.1, 1 + thuPct / 100);
          h.AS = Math.max(Math.min(MIN_AS * TOC_TRAN, b.AS), b.AS / Math.max(0.1, 1 + asPct / 100) / Math.max(0.1, 1 - Math.min(90, sum(h, E.PHE_THU_PHAP)) / 100));
          const hpMax = b.HPMax * (1 + sum(h, E.HO_THE) / 100);
          if (hpMax !== h.HPMax) {
            h.HP = Math.min(hpMax, h.HP * hpMax / h.HPMax);
            h.HPMax = hpMax;
          }
          const tk = {};
          for (const [k, key] of [["Cong", "TKCong"], ["Thu", "TKThu"], ["AS", "TKAS"], ["HPMax", "TKHPMax"]]) {
            const v = R(k === "Cong" ? h[k] / CONG_K : h[k]);
            if (Math.abs(v - (h.shown[k] ?? -1)) > Math.max(1, (h.shown[k] || 0) * 0.01)) {
              h.shown[k] = v;
              tk[key] = { HID: h.HID, [k]: v };
            }
          }
          if (Object.keys(tk).length && at !== void 0) states.push({ T: R(at), ...tk });
        }
        heroes.forEach((h) => recalc(h));
        function heal(h, v, at) {
          if (h.dead || v <= 0) return;
          if (has(h, E.AM_HAN)) return;
          const real = Math.min(h.HPMax - h.HP, v);
          healTotal += real;
          h.HP += real;
          if (real >= h.HPMax * 0.01)
            states.push({ T: R(at), HUTrD: { HID: h.HID, Hp: R(h.HP), HpLost: -R(real) }, TKHP: { HID: h.HID, HP: R(h.HP) } });
          else states.push({ T: R(at), TKHP: { HID: h.HID, HP: R(h.HP) } });
        }
        function mp(h, v, at) {
          if (h.dead) return;
          h.MP = Math.max(0, Math.min(h.MPMax, h.MP + v));
          if (at !== void 0) states.push({ T: R(at), TKMP: { HID: h.HID, MP: R(h.MP) } });
        }
        function die(f, at, killer) {
          if (f.dead || f.HP > 0) return;
          if (f.tr.revive && !f.revived && roll(f.tr.revive[0])) {
            f.revived = true;
            hit("revive");
            f.HP = f.HPMax * f.tr.revive[1] / 100;
            f.MP = f.MPMax;
            f.effs.filter((e) => HARMFUL.has(e.type)).forEach((e) => {
              e.until = at;
            });
            states.push({ T: R(at), HSData: { HID: f.HID, HP: R(f.HP), MP: R(f.MP) }, TKHP: { HID: f.HID, HP: R(f.HP) } });
            applyEff(f, f, { type: E.HO_THE, chance: 100, dur: 5, val: 0 }, at, "");
            return;
          }
          f.dead = true;
          f.effs = [];
          states.push({ T: R(at), SD: { HID: f.HID, S: S.DEAD, ...pos(f), D: pos(f) } });
          if (killer && killer.tr.killHeal && !killer.dead) {
            hit("killHeal");
            heal(killer, killer.HPMax * killer.tr.killHeal[1] / 100, at);
          }
          for (const a of alive(f.TeamID)) if (a.tr.allyDeathAS) {
            hit("allyDeathAS");
            applyEff(a, a, { type: E.TANG_TOC, chance: 100, dur: 999, val: a.tr.allyDeathAS[0] }, at, "", true);
          }
        }
        const mitig = (f) => {
          const th = f.Thu * (f.sks.some((s) => s.code === "VC_PHONG_HOA_TUYET_NGUYET") ? 2 : 1);
          return 1 - th / (th + 400 + 50 * (f.Level || 1));
        };
        const show = (f, at, byVC, dmg, flags = {}) => states.push({ T: R(at), HUAList: [{
          HID: f.HID,
          LT: 0,
          ByVC: byVC,
          TD: { HP: R(f.HP), TTData: { HpMatDi: dmg, Ne: !!flags.ne, Cr: !!flags.cr, Do: !!flags.do, Phan: !!flags.phan } }
        }] });
        function hurt(src, f, dmg, at, byVC, extra = {}) {
          if (f.dead) return 0;
          if (src && src.TeamID !== f.TeamID) f.hitAt = f.hitAt || at;
          const ft = f.tr, st = src.tr;
          if (!extra.noDodge && !has(f, E.PHONG_THAN_PHAP)) {
            let ne = (f.ps.ne || 0) + sum(f, E.LANG_BA) - (src.ps.chinhXac || 0);
            if (ft.dodgeLow && hpPct(f) < ft.dodgeLow[0]) ne += ft.dodgeLow[1];
            if (ft.equalDodge && alive(1).length === alive(2).length) ne += ft.equalDodge[0];
            const evade = ft.evade && roll(ft.evade[0]) && ready(f, "evade", ft.evade[1]);
            if (evade || roll(Math.min(NE_CAP, ne))) {
              hit("ne");
              show(f, at, byVC, 0, { ne: true });
              if (ft.healDodge && ready(f, "healDodge", 1.5)) {
                hit("healDodge");
                heal(f, f.HPMax * ft.healDodge[0] / 100, at);
                if (ft.healDodge[1]) mp(f, f.MPMax * ft.healDodge[1] / 100);
              }
              if (ft.dodgeReflect && !src.dead) {
                hit("dodgeReflect");
                hurt(f, src, f.base.Cong * ft.dodgeReflect[0] / 100, at + 0.1, "", { noDodge: true, noProc: true });
              }
              if (st.missAS && roll(st.missAS[0]) && ready(src, "missAS", st.missAS[3])) {
                hit("missAS");
                applyEff(src, src, { type: E.TANG_TOC, chance: 100, dur: st.missAS[2], val: st.missAS[1] }, at, "");
              }
              return 0;
            }
          }
          let mul = 1, crit = !!extra.crit;
          if (!extra.noProc) {
            if (st.satKhi && hpPct(src) < st.satKhi[0]) {
              mul *= 1 + st.satKhi[1] / 100;
              if (roll(st.satKhi[2])) {
                crit = true;
                mul *= st.satKhi[3];
                hit("satKhi");
              }
            }
            if (byVC && st.tuLa) mul *= 1 + st.tuLa[2] / 100;
            if (byVC && st.critLow && hpPct(src) < st.critLow[0] && roll(st.critLow[1])) {
              crit = true;
              mul *= st.critLow[2];
              hit("critLow");
            }
            if (st.execute && hpPct(f) < st.execute[0] && roll(st.execute[1])) {
              crit = true;
              mul *= st.execute[2];
              hit("execute");
            }
            if (has(src, E.BANG_CO_NGOC_COT)) mul *= 1 + (st.banhCo ? st.banhCo[0] : 0) / 100;
            if (byVC && src.ps.tmlVC) mul *= 1 + src.ps.tmlVC / 100;
            if (byVC && st.hkHoa && !src.hkHoaDung) {
              src.hkHoaDung = true;
              mul *= 1 + st.hkHoa[0] / 100;
              hit("hkHoa");
            }
            if (!crit && roll((src.ps.crit || 0) + sum(src, E.CUONG_HOA) - (f.ps.khangBao || 0))) {
              crit = true;
              mul *= src.ps.critX || 1.5;
              hit("crit");
            }
          }
          let red = 0;
          if (ft.redAll && !extra.ignorePassive) red += ft.redAll[0];
          if (ft.hkKim) red += ft.hkKim[0];
          if (byVC && ft.hkMoc && !f.hkMocDung) {
            f.hkMocDung = true;
            red += ft.hkMoc[0];
            hit("hkMoc");
          }
          if (byVC) {
            red += ft.redVC && !extra.ignorePassive ? ft.redVC[0] : 0;
            if (f.ps.khangChuong && !extra.ignorePassive) red += f.ps.khangChuong;
            if (f.ps.redVC && !extra.ignorePassive) {
              if (!f.ps.block) red += f.ps.redVC;
              else if (!extra.ignoreBlock && roll(f.ps.block)) {
                red += f.ps.redVC;
                hit("block");
                show(f, at, byVC, 0, { do: true });
                if (ft.blockDebuff && roll(ft.blockDebuff[0]) && ready(f, "blockDebuff", ft.blockDebuff[3])) {
                  for (const e of enemiesOf(f)) if (Math.hypot(e.X - f.X, e.Z - f.Z) < 3) applyEff(f, e, { type: E.SUY_NHUOC, chance: 100, dur: ft.blockDebuff[2], val: ft.blockDebuff[1] }, at, "");
                }
              }
            }
            if (has(f, E.KHANG_SAT_THUONG_VC)) red += 70;
          }
          if (has(f, E.CUONG_HOA) && ft.cuongHoa && !extra.ignorePassive) red += ft.cuongHoa[2];
          if (has(f, E.HO_THE)) red += HO_THE_RED;
          dmg *= mul * (1 - Math.min(RED_CAP, red) / 100);
          if (ft.mpShield && f.MP > f.MPMax * 0.3) {
            const part = dmg * ft.mpShield[0] / 100, need = part / (ft.mpShield[1] / MP_SHIELD_DIV);
            const used = Math.min(f.MP - f.MPMax * 0.3, need);
            dmg -= used * (ft.mpShield[1] / MP_SHIELD_DIV);
            f.MP -= used;
            hit("mpShield");
            states.push({ T: R(at), TKMP: { HID: f.HID, MP: R(f.MP) } });
          }
          dmg = Math.min(Math.ceil(f.HP), Math.max(1, Math.round(dmg)));
          f.HP = Math.max(0, f.HP - dmg);
          dmgTotal[src.TeamID] += dmg;
          states.push({
            T: R(at),
            HUAList: [{ HID: f.HID, LT: 0, ByVC: byVC, TD: { HP: R(f.HP), TTData: { HpMatDi: dmg, Ne: false, Cr: crit, Do: false, Phan: !!extra.phan } } }],
            TKHP: { HID: f.HID, HP: R(f.HP) }
          });
          if (ft.bachCot) recalc(f, at);
          if (!extra.noProc && !src.dead) {
            if (st.lifesteal) {
              heal(src, dmg * st.lifesteal[0] / 100, at);
              hit("lifesteal");
            }
            if (ft.hkThuy && !f.dead && src.TeamID !== f.TeamID) {
              hit("hkThuy");
              hurt(f, src, (f.base.Thu || f.Thu) * ft.hkThuy[0] / 100, at + 0.1, "", { noDodge: true, noProc: true, phan: true });
            }
            if (st.thienMa && hpPct(src) < st.thienMa[0]) {
              heal(src, dmg * st.thienMa[1] / 100, at);
              hit("thienMa");
            }
            if (st.burnMp && roll(st.burnMp[0])) {
              mp(f, -f.MPMax * st.burnMp[1] / 100, at);
              hit("burnMp");
            }
            if (st.stunHit && roll(st.stunHit[0])) {
              applyEff(src, f, { type: E.CHOANG, chance: 100, dur: st.stunHit[1], val: 0 }, at, "");
              hit("stunHit");
            }
            if (st.multiCC && roll(st.multiCC[0])) {
              applyEff(src, f, { type: E.CHOANG, chance: 100, dur: st.multiCC[1], val: 0 }, at, "");
              hit("multiCC");
            }
            if (st.dinhThanHit && roll(st.dinhThanHit[0])) {
              applyEff(src, f, { type: E.DINH_THAN, chance: 100, dur: st.dinhThanHit[1], val: 0 }, at, "");
              hit("dinhThanHit");
            }
            if (st.phongChieuHit && roll(st.phongChieuHit[0])) {
              applyEff(src, f, { type: E.PHONG_CHIEU, chance: 100, dur: st.phongChieuHit[1], val: 0 }, at, "");
              hit("phongChieuHit");
            }
            if (byVC && st.dinhThanVC && roll(st.dinhThanVC[0])) {
              applyEff(src, f, { type: E.DINH_THAN, chance: 100, dur: st.dinhThanVC[1], val: 0 }, at, "");
              hit("dinhThanVC");
            }
            if (!f.dead && f.HP > 0) {
              if (ft.stunBack && roll(ft.stunBack[0])) {
                applyEff(f, src, { type: E.CHOANG, chance: 100, dur: ft.stunBack[1], val: 0 }, at, "");
                hit("stunBack");
              }
              if (ft.diemHuyetBack && !byVC && roll(ft.diemHuyetBack[0])) {
                applyEff(f, src, { type: E.DIEM_HUYET, chance: 100, dur: ft.diemHuyetBack[1], val: 0, soft: true }, at, "dhb");
                hit("diemHuyetBack");
              }
              if (ft.baThe && roll(ft.baThe[0]) && ready(f, "baThe", ft.baThe[2])) {
                hit("baThe");
                applyEff(f, f, { type: E.BA_THE, chance: 100, dur: ft.baThe[1], val: 0 }, at, "");
                applyEff(f, f, { type: E.HO_THE, chance: 100, dur: ft.baThe[1], val: 0 }, at, "");
              }
              if (ft.hoTheProc && roll(15)) {
                hit("hoTheProc");
                applyEff(f, src, { type: E.TANG_TOC, chance: 100, dur: 1.5, val: -ft.hoTheProc[0] }, at, "hoThe");
              }
              if (ft.banhCo && roll(30) && ready(f, "banhCo", ft.banhCo[2])) {
                hit("banhCo");
                f.effs.filter((e) => HARMFUL.has(e.type)).forEach((e) => {
                  e.until = at;
                });
                applyEff(f, f, { type: E.BANG_CO_NGOC_COT, chance: 100, dur: ft.banhCo[1], val: 0 }, at, "");
              }
              const stack = ft.stackHurt ? { v: ft.stackHurt[0], max: ft.stackHurt[1], dur: ft.stackHurt[2], type: E.THAI_CUC_KHI } : ft.stackHurt2 ? { v: ft.stackHurt2[0], max: ft.stackHurt2[2], dur: ft.stackHurt2[1], type: E.TANG_THU } : null;
              if (stack) {
                const mine = f.effs.filter((e) => e.byVC === "stack");
                if (mine.length < stack.max) {
                  const ef = applyEff(f, f, { type: E.TANG_THU, chance: 100, dur: stack.dur, val: stack.v }, at, "stack", true);
                  hit("stack");
                } else mine.forEach((e) => {
                  e.until = at + stack.dur;
                });
              }
              if (ft.rage) {
                const mine = f.effs.filter((e) => e.byVC === "rage");
                if (mine.length < ft.rage[2]) {
                  applyEff(f, f, { type: E.TANG_TOC, chance: 100, dur: 5, val: ft.rage[0] }, at, "rage", true);
                  hit("rage");
                }
              }
              if (ft.mpOnHurt && roll(ft.mpOnHurt[0])) {
                mp(f, dmg * ft.mpOnHurt[1] / 100);
                hit("mpOnHurt");
              }
              if (ft.mpLow && f.MP < f.MPMax * ft.mpLow[0] / 100) {
                mp(f, f.MPMax * ft.mpLow[1] / 100);
                hit("mpLow");
              }
              if (ft.neProc && roll(ft.neProc[0]) && ready(f, "neProc", ft.neProc[3])) {
                applyEff(f, f, { type: E.LANG_BA, chance: 100, dur: ft.neProc[2], val: ft.neProc[1] }, at, "");
                hit("neProc");
              }
              if (ft.counter && !has(f, E.VAN_KIEM) && !byVC && roll(ft.counter[0]) && ready(f, "counter", 1)) {
                hit("counter");
                for (let k = 0; k < ft.counter[1]; k++) hurt(f, src, f.Cong * mitig(src), at + 0.2 + k * 0.2, "", { noProc: true, phan: true });
              }
              if (f.ps.reflect && !has(f, E.VAN_KIEM) && !byVC) {
                hit("reflect");
                hurt(f, src, f.base.Cong * f.ps.reflect / 100 * mitig(src), at + 0.1, "", { noDodge: true, noProc: true, phan: true });
              }
              if (ft.reflectAll && !has(f, E.VAN_KIEM)) {
                const foes = enemiesOf(f);
                hit("reflectAll");
                for (const e of foes) hurt(f, e, dmg * ft.reflectAll[0] / 100 / foes.length, at + 0.15, "", { noDodge: true, noProc: true, phan: true });
              }
              if (byVC && ft.allyHealVC) {
                for (const a of alive(f.TeamID)) if (a !== f && Math.hypot(a.X - f.X, a.Z - f.Z) < 3 && roll(ft.allyHealVC[0])) {
                  heal(a, dmg * ft.allyHealVC[1] / 100, at);
                  hit("allyHealVC");
                }
              }
              if (ft.baTheLow && !f.once.baTheLow && hpPct(f) < ft.baTheLow[0]) {
                f.once.baTheLow = true;
                hit("baTheLow");
                f.effs.filter((e) => HARMFUL.has(e.type)).forEach((e) => {
                  e.until = at;
                });
                applyEff(f, f, { type: E.BA_THE, chance: 100, dur: 999, val: 0 }, at, "");
                applyEff(f, f, { type: E.TANG_THU, chance: 100, dur: 999, val: ft.baTheLow[1] }, at, "", true);
              }
            }
          }
          die(f, at + 0.1, src);
          return dmg;
        }
        function applyEff(src, f, e, at, byVC, stack = false, baseDmg = 0) {
          if (f.dead || !roll(e.chance)) return null;
          const harmful = HARMFUL.has(e.type);
          if (harmful && has(f, E.BA_THE)) return null;
          if (DISABLE.has(e.type) && !e.soft && (f.ccImm || 0) > at) return null;
          let dur = e.dur;
          if (harmful && src && src.tr.badDur && byVC) dur *= 1 + src.tr.badDur[0] / 100;
          if (harmful && f.tr.thuanBo && hpPct(f) > f.tr.thuanBo[0]) dur *= 1 - f.tr.thuanBo[1] / 100;
          if (harmful && f.ps.hoaGiai) dur *= 1 - Math.min(80, f.ps.hoaGiai) / 100;
          if (!stack) {
            const old = f.effs.find((x) => x.type === e.type && x.byVC === byVC);
            if (old) {
              old.until = Math.max(old.until, at + dur);
              return old;
            }
          }
          let dot = baseDmg * e.val / 100;
          if (e.type === E.TRUNG_DOC && src && src.tr.docDmg) dot *= 1 + src.tr.docDmg[0] / 100;
          const ef = { id: ++huId, type: e.type, val: e.val, until: at + dur, byVC, src, tick: at + 1, dot, soft: !!e.soft };
          f.effs.push(ef);
          states.push({ T: R(at), HUAList: [{ HID: f.HID, LT: R(dur), ByVC: byVC, VCHD: { ID: ef.id, Type: e.type } }] });
          if (DISABLE.has(e.type) && !e.soft) states.push({ T: R(at), SD: { HID: f.HID, S: e.type === E.DINH_THAN ? S.DINH_THAN : S.CHOANG, ...pos(f) } });
          recalc(f, at);
          if (harmful && DISABLE.has(e.type) && f.tr.reflectCC && src && src !== f && byVC !== "rcc" && roll(f.tr.reflectCC[0])) {
            hit("reflectCC");
            applyEff(f, src, e, at, "rcc");
          }
          return ef;
        }
        function tickEffects(h) {
          if (h.dead) return;
          let changed = false;
          for (const ef of [...h.effs]) {
            if ([E.XUAT_HUYET, E.TRUNG_DOC].includes(ef.type) && t >= ef.tick && ef.dot > 0) {
              ef.tick += 1;
              hurt(ef.src, h, ef.dot, t, ef.byVC, { noDodge: true, noProc: true });
              if (h.dead) return;
            }
            if (ef.type === E.TAU_HOA && t >= ef.tick) {
              ef.tick += 1;
              h.MP = Math.max(0, h.MP - ef.dot);
            }
            if (t >= ef.until) {
              h.effs.splice(h.effs.indexOf(ef), 1);
              changed = true;
              states.push({ T: R(t), HURList: [{ HID: h.HID, HUID: ef.id }] });
              if (DISABLE.has(ef.type) && !ef.soft && !h.effs.some((x) => DISABLE.has(x.type) && !x.soft)) {
                h.ccImm = t + CC_IMM;
                states.push({ T: R(t), SD: { HID: h.HID, S: S.IDLE, ...pos(h) } });
              }
            }
          }
          if (Math.abs(t - Math.round(t)) < 1e-6) {
            let mpReg = h.MPReg;
            if (h.tr.mpRegLow && hpPct(h) < h.tr.mpRegLow[0]) mpReg *= 1 + h.tr.mpRegLow[1] / 100;
            h.MP = Math.min(h.MPMax, h.MP + mpReg);
            let hpReg = h.HPReg;
            if (h.tr.stackHurt) hpReg += h.HPMax * 2e-3 * h.effs.filter((e) => e.byVC === "stack").length * h.tr.stackHurt[0] / 6;
            if (has(h, E.CUONG_HOA) && h.tr.cuongHoa) hpReg = Math.max(hpReg, h.HPMax * 0.01) * 5;
            if (hpReg > 0 && h.HP < h.HPMax) heal(h, hpReg, t);
            if (h.tr.cuongHoa && ready(h, "cuongHoa", h.tr.cuongHoa[0])) {
              hit("cuongHoa");
              applyEff(h, h, { type: E.CUONG_HOA, chance: 100, dur: h.tr.cuongHoa[1], val: 0 }, t, "ch");
            }
            if (h.tr.bachCot) recalc(h, t);
          }
          if (changed) recalc(h, t);
        }
        function castSkill(h, tgt, foes, copy = null) {
          const sk = copy || h.sk;
          const c = sk.c, kind = c.CongKichStr, eff = sk.eff, code = sk.code, tr = h.tr;
          const pow = copy ? 0.7 : 1;
          let cdMul = 1, mpMul = 1;
          if (tr.tuLa) {
            cdMul *= 1 - tr.tuLa[0] / 100;
            mpMul *= 1 - tr.tuLa[1] / 100;
          }
          if (tr.cdLow && hpPct(h) < tr.cdLow[0]) {
            cdMul *= 1 - tr.cdLow[1] / 100;
            mpMul *= 1 - tr.cdLow[1] / 100;
          }
          if (tr.cdProc && roll(tr.cdProc[0])) {
            cdMul *= 1 - tr.cdProc[1] / 100;
            hit("cdProc");
          }
          if (tr.burnMp) mpMul *= 0.8;
          if (tr.freeMp && roll(tr.freeMp[0])) {
            mpMul = 0;
            hit("freeMp");
          }
          if (!copy) {
            h.sk.cd = (c.Cooldown ?? 8) * cdMul;
            h.cd = c.Cooldown === 0 ? h.AS : Math.max(h.cd, c.CastTime || 1);
            h.MP = Math.max(0, h.MP - (c.TieuHao || 0) * mpMul);
          }
          const vcd = { TID: tgt.HID, VC: VCT[code] || 0 };
          const allies = alive(h.TeamID);
          let hits = [];
          if (kind === "PHU_TRO") {
            vcd.TID = h.HID;
            vcd.IPhuTro = { DongDoiHoTroList: allies.map((a) => a.HID) };
          } else if (kind === "DA_THE") {
            vcd.IDaThe = { X: R(tgt.X), Z: R(tgt.Z) };
            const rad = Math.max(2, (c.Parameter_1 || 250) / 100);
            hits = foes.filter((f) => Math.hypot(f.X - tgt.X, f.Z - tgt.Z) <= rad);
          } else {
            vcd.IDonThe = {};
            hits = [tgt];
            if (/trúng (thêm 1|2)/.test(c.Mota2 || "")) {
              const o = foes.find((f) => f !== tgt);
              if (o) hits.push(o);
            }
          }
          h.lastAtk = null;
          h.mv = null;
          states.push({ T: R(t), SD: { HID: h.HID, S: S.ATTACK_SKILL, ...pos(h), VCD: vcd } });
          if (kind === "DA_THE") {
            hit("aoeCast");
            stat.aoeTg = (stat.aoeTg || 0) + hits.length;
          } else if (kind === "DON_THE") hit("stCast");
          const at = copy ? t + 0.2 : t + (c.CastTime || 1) * 0.6;
          const cm = (c.Mota2 || "").match(/tỉ lệ (\d+)% bạo kích (?:với sát thương )?x(\d+(?:\.\d+)?)/);
          const soHit = Math.max(1, Math.min(c.SoHit || 1, 4));
          const lv = sk.level || h.SkillLevel || 10;
          const sc = (c.ChiSo_1 || 0) + (c.TangTruong_1 || 0) * (lv - 1), sc2 = (c.ChiSo_2 || 0) + (c.TangTruong_2 || 0) * (lv - 1);
          const id = code.slice(3);
          let skPct = (c.SatThuong ?? 100) + (c.TangTruong || 0) * (lv - 1);
          if (c.Cooldown === 0) skPct += 100;
          let critCh = cm ? +cm[1] : 0, critX = cm ? +cm[2] : 1;
          let atkStat = h.Cong;
          const ex = {};
          if (id === "TIEU_LY_PHI_DAO") {
            critCh = sc;
            critX = 1.5;
          }
          if (id === "AM_NHIEN_TIEU_HON_CHUONG") critCh += sc * heroes.filter((a) => a.TeamID === h.TeamID && a.dead).length;
          if (id === "THIEN_KIEM_CAN_KHON") {
            critCh = sc;
            critX = 2.5;
          }
          if (id === "TAM_PHAN_QUY_NGUYEN_KHI") atkStat = h.Thu * 1.5;
          if (id === "THANH_TAM_QUYET") {
            atkStat = h.HPMax / 8 * 1.5;
            h.ttq = Math.min(100, h.ttq || 0);
            atkStat *= 1 + h.ttq / 100;
            ex.ignoreBlock = true;
          }
          if (id === "PHONG_HOA_TUYET_NGUYET") {
            atkStat = h.Thu * 1.5;
            ex.noDodge = true;
          }
          if (id === "THANH_LINH_KIEM_PHAP") ex.ignorePassive = true;
          if (id === "THIEN_KIEM_CAN_KHON") {
            const pool = hits.length ? hits : [tgt];
            const n = Math.min(c.SoHit || 8, 8);
            hits = [];
            for (let k = 0; k < n; k++) hits.push(pool[Math.floor(Math.random() * pool.length)]);
          }
          let healPool = 0, chain = 0;
          const aoeN = new Set(hits).size;
          const hitOne = (f, delay, total0) => {
            if (f.dead) return 0;
            const crit = roll(critCh);
            let total = (total0 ?? atkStat * skPct / 100 * DMG_MUL * pow * mitig(f)) * (crit ? id === "THIEN_KIEM_CAN_KHON" && roll(40) ? 3.5 : critX : 1);
            if (id === "THIEN_SON_CHIET_MAI_THU") total += sc * f.Thu * pow;
            let dealt = 0;
            const nHit = id === "THIEN_KIEM_CAN_KHON" ? 1 : soHit;
            if (id === "THIEN_KIEM_CAN_KHON") total /= hits.length;
            else if (kind === "DA_THE" && aoeN > 1) total *= Math.min(1, AOE_K / Math.sqrt(aoeN));
            for (let k = 0; k < nHit; k++) {
              if (f.dead) break;
              let d = hurt(h, f, total / nHit, delay + k * 0.15, code, { crit, ...ex });
              dealt += d;
              if (id === "DAU_CHUYEN_TINH_DI" && roll(c.Parameter_1 || 15)) {
                hit("sp_dauChuyen");
                dealt += hurt(h, f, total / nHit, delay + k * 0.15 + 0.08, code, { noDodge: true, ...ex });
              }
              if (id === "THIEN_NGOAI_PHI_TIEN" && !f.dead) {
                f.MP = Math.max(0, f.MP - d * sc / 100);
                if (f.MP <= 0) {
                  hit("sp_thienNgoai");
                  applyEff(h, f, { type: E.CHOANG, chance: 100, dur: c.Parameter_2 || 3, val: 0 }, delay + k * 0.15, code);
                  break;
                }
              }
            }
            if (id === "HOA_CONG_DAI_PHAP") {
              mp(f, -f.MPMax * (c.Parameter_1 || 15) / 100, delay);
              hit("sp_hoaCong");
            }
            if (id === "THIEN_SON_LUC_DUONG_CHUONG") applyEff(h, f, { type: E.PHONG_THAN_PHAP, chance: c.Parameter_1 || 100, dur: c.Parameter_2 || 5, val: 0 }, delay, code);
            if (id === "PHONG_HOA_TUYET_NGUYET") applyEff(h, f, { type: E.PHONG_THAN_PHAP, chance: 100, dur: c.Parameter_3 || 3, val: 0 }, delay, code);
            if (id === "THAU_THIEN_HOAN_NHAT" && roll(c.Parameter_4 || 25)) {
              hit("sp_thauThien");
              applyEff(h, f, { type: E.SUY_NHUOC, chance: 100, dur: c.Parameter_6 || 3, val: c.Parameter_5 || 15 }, delay, code);
              applyEff(h, f, { type: E.TRIET_PHONG, chance: 100, dur: c.Parameter_6 || 3, val: c.Parameter_5 || 15 }, delay, code);
            }
            if (id === "SAT_THAN_DIET_PHAT") {
              healPool += dealt * sc / 100;
              if (roll(sc2)) applyEff(h, f, { type: E.AM_HAN, chance: 100, dur: 5, val: 0 }, delay, code);
            }
            if (id === "VAN_KIEM_QUY_TONG") {
              applyEff(h, f, { type: E.VAN_KIEM, chance: 100, dur: c.Parameter_1 || 4, val: 0 }, delay, code);
              if (!f.dead && hpPct(f) < (c.Parameter_2 || 60)) {
                hit("sp_vanKiem");
                for (const o of foes) if (o !== f && !o.dead && Math.hypot(o.X - f.X, o.Z - f.Z) < 3) hurt(h, o, total * sc / 100, delay + 0.2, code, { noProc: true });
              }
            }
            if (id === "CAU_HON_THAT_DOAT" && !f.dead) {
              if (hpPct(f) < sc) {
                hit("sp_cauHon");
                for (const o of foes) if (o !== f && !o.dead && Math.hypot(o.X - f.X, o.Z - f.Z) < (c.Parameter_1 || 275) / 100) hurt(h, o, total * (c.Parameter_2 || 75) / 100, delay + 0.2, code, { noProc: true });
              }
              if (hpPct(f) < (c.Parameter_3 || 10)) applyEff(h, f, { type: E.PHONG_THAN_PHAP, chance: 100, dur: c.Parameter_4 || 5, val: 0 }, delay, code);
            }
            if (id === "TAM_PHAN_QUY_NGUYEN_KHI") {
              for (const ef of f.effs.filter((x) => !HARMFUL.has(x.type))) ef.until = delay;
              hit("sp_tamPhan");
            }
            if (id === "THANH_LINH_KIEM_PHAP" && f.HP <= 0) f.revived = true;
            if (id === "TIEU_LY_PHI_DAO" && crit && chain < 3 && !f.dead) {
              chain++;
              hit("sp_tieuLy");
              hitOne(f, delay + 0.4);
            }
            const maxSt = +((c.Mota2 || "").match(/chồng (?:lên )?(\d+) lần/) || [])[1] || 0;
            for (const e of eff.hit) applyEff(h, f, e, delay + 0.05, code, maxSt > 1 && f.effs.filter((x) => x.type === e.type && x.byVC === code).length < maxSt, total);
            return dealt;
          };
          for (const f of hits) hitOne(f, at);
          if (id === "TAM_PHAN_QUY_NGUYEN_KHI" && !copy) h.sk.cd = Math.max(h.sk.cd * 0.5, h.sk.cd - (c.Parameter_3 || 1) * hits.length);
          if (id === "SAT_THAN_DIET_PHAT" && healPool > 0) {
            const al = alive(h.TeamID);
            hit("sp_satThan");
            for (const a of al) heal(a, healPool / al.length * HEAL_MUL, at + 0.2);
          }
          if (id === "THANH_TAM_QUYET") h.ttq = Math.min(100, (h.ttq || 0) + sc);
          if (id === "PHONG_HOA_TUYET_NGUYET") {
            hit("sp_phongHoa");
            applyEff(h, h, { type: E.TANG_THU, chance: 100, dur: c.Parameter_2 || 7, val: sc }, at, "phtn", true);
          }
          for (const e of eff.self) applyEff(h, h, e, at, code);
          for (const e of eff.team) for (const a of allies) applyEff(h, a, e, at, code);
          for (const e of eff.foes) for (const f of foes) applyEff(h, f, e, at, code);
          if (eff.heal) for (const a of allies) {
            if (a.dead) continue;
            const v = Math.min(a.HPMax - a.HP, h.base.Cong * eff.heal.hp / 100 * pow * HEAL_MUL);
            heal(a, v, at);
            if (eff.heal.mp) mp(a, a.MPMax * eff.heal.mp / 100, at);
            if (tr.healToDmg && v > 0) {
              for (const f of foes) if (Math.hypot(f.X - a.X, f.Z - a.Z) < 3) {
                hit("healToDmg");
                hurt(h, f, v * tr.healToDmg[0] / 100, at + 0.1, code, { noDodge: true, noProc: true });
              }
            }
          }
          if (!copy) for (const e of foes) {
            if (e.dead || !e.tr.copySkill || e.effs.some((x) => DISABLE.has(x.type) || x.type === E.PHONG_CHIEU)) continue;
            if (!roll(e.tr.copySkill[0]) || !ready(e, "copy", 2)) continue;
            hit("copySkill");
            const myFoes = enemiesOf(e);
            if (!myFoes.length) break;
            const tg = myFoes.includes(h) ? h : myFoes[0];
            const saved = t;
            t = at + 0.3;
            castSkill(e, tg, myFoes, { code, c, eff: sk.eff });
            t = saved;
          }
        }
        function basicAttack(h, tgt) {
          const nhip = Math.max(DT, h.AS);
          h.cd = Math.max(h.cd, -DT) + nhip;
          const la = h.lastAtk;
          h.combo = la && t - la.t <= nhip + 0.25 ? (h.combo + 1) % 4 : 0;
          h.lastAtk = { t };
          h.mv = null;
          states.push({ T: R(t), SD: { HID: h.HID, S: S.ATTACK_THUONG, ...pos(h), AT: { TID: tgt.HID, AS: R(nhip), CNbr: h.combo } } });
          let dmg = h.Cong * mitig(tgt) * BASIC_MUL;
          const tr = h.tr;
          if (tr.dienCuong && (has(h, E.TAM_MA) || roll(tr.dienCuong[0]))) {
            if (!has(h, E.TAM_MA)) applyEff(h, h, { type: E.TAM_MA, chance: 100, dur: 5, val: 0 }, t, "dc");
            dmg += h.HPMax * tr.dienCuong[1] / 100;
            h.HP = Math.max(1, h.HP - h.HPMax * 0.03);
            hit("dienCuong");
          }
          if (tr.phongSuong) {
            if (!has(h, E.PHONG_SUONG) && roll(tr.phongSuong[0]) && ready(h, "ps", tr.phongSuong[3])) {
              applyEff(h, h, { type: E.PHONG_SUONG, chance: 100, dur: tr.phongSuong[1], val: 0 }, t, "ps");
              hit("phongSuong");
            }
            if (has(h, E.PHONG_SUONG)) dmg += h.HPMax * tr.phongSuong[2] / 100;
          }
          hurt(h, tgt, dmg, t + 0.3, "");
        }
        const MT_VAL = [null, ["HP", -1], ["HP", 1], ["Cong", 1], ["Cong", -1], ["Thu", 1], ["Thu", -1], ["MP", 1], ["MP", -1]];
        const mpPct = (x) => x.MP / x.MPMax * 100;
        function skillPlan(h, foes, tgt) {
          const p = h.vcs, X = p.DungKhi_TieuChi_ThapHonPercent || 0, Y = p.NgungDungKhi_TieuChi_ThapHonPercent || 0;
          if (Y > 0 && (p.NgungDungKhi === 1 ? mpPct(h) : hpPct(h)) < Y) {
            hit("vc_ngung");
            return null;
          }
          const support = h.sk.c.CongKichStr === "PHU_TRO";
          let t2 = tgt, pool = null;
          if (support) {
            const al = alive(h.TeamID), pick = p.DongDoiMucTieuHoTros || [];
            pool = pick.length ? al.filter((a) => pick.includes(a.HID) || pick.includes(a.slot)) : al;
            if (!pool.length) pool = al;
            t2 = pool.reduce((a, b) => hpPct(b) < hpPct(a) ? b : a);
          } else if (p.MucTieuChieu === 10) {
            for (const s of p.MucTieuChieuSlots || []) {
              const f = foes.find((x) => x.slot === s);
              if (f) {
                t2 = f;
                break;
              }
            }
          } else if (MT_VAL[p.MucTieuChieu]) {
            const [k, sg] = MT_VAL[p.MucTieuChieu];
            t2 = foes.reduce((a, b) => sg * (b[k] - a[k]) < 0 ? b : a);
          }
          if (t2 !== tgt) hit("vc_mucTieu");
          const ok = [
            () => true,
            () => hpPct(t2) < X,
            () => hpPct(h) < X,
            () => mpPct(t2) < X,
            () => (pool || [h]).some((a) => a.effs.some((e) => HARMFUL.has(e.type))),
            () => hpPct(t2) > X
          ][p.DungKhi || 0];
          if (ok && !ok()) {
            hit("vc_cho");
            return null;
          }
          return { tgt: t2 };
        }
        const dist = (a, b) => Math.hypot(a.X - b.X, a.Z - b.Z);
        const CT_VAL = [null, "HP", "HP", "Cong", "Cong", "Thu", "Thu", "MP", "MP"];
        function nearestSpread(h, foes) {
          let tgt = foes[0], best = Infinity, score = Infinity;
          for (const f of foes) {
            const d = dist(f, h);
            const crowd = heroes.filter((o) => o !== h && !o.dead && !o.du && o.TeamID === h.TeamID && o.tgt === f).length;
            const sc = d + crowd * 1.5 - (f === h.tgt ? 1 : 0);
            if (sc < score) {
              score = sc;
              best = d;
              tgt = f;
            }
          }
          return { tgt, best };
        }
        function pickTarget(h, foes) {
          const n = h.ct.n;
          const passive2 = n >= 9 && n <= 18 || n === 20;
          if (passive2 && !h.aggro) {
            const near = foes.some((f) => dist(f, h) <= Math.max(h.Range, 2.5) + 1);
            if (!near && !h.hitAt && t < 6 && !heroes.some((o) => o.TeamID === h.TeamID && o.hitAt && dist(o, h) < 4)) return null;
            h.aggro = true;
            hit("ct_aggro");
          }
          if (n === 18) {
            const ally = heroes.find((o) => o.TeamID === h.TeamID && o.slot === h.ct.bao && o !== h && !o.dead && !o.du);
            if (ally) {
              const atk = foes.filter((f) => f.tgt === ally);
              const pool = atk.length ? atk : foes;
              let tgt2 = pool[0];
              for (const f of pool) if (dist(f, ally) < dist(tgt2, ally)) tgt2 = f;
              if (!atk.length && dist(tgt2, ally) > 4 && dist(h, ally) < 2) return null;
              hit("ct_baoVe");
              return { tgt: tgt2, best: dist(tgt2, h) };
            }
            return nearestSpread(h, foes);
          }
          if (n === 19 || n === 20) {
            for (const s of h.ct.slots) {
              const f = foes.find((x) => x.slot === s);
              if (f) {
                hit("ct_slot");
                return { tgt: f, best: dist(f, h) };
              }
            }
            return nearestSpread(h, foes);
          }
          const c = n % 9;
          if (!c) return nearestSpread(h, foes);
          const k = CT_VAL[c], sign = c % 2 ? 1 : -1;
          let tgt = foes[0];
          for (const f of foes) {
            const dv = sign * (f[k] - tgt[k]);
            if (dv < -1e-6 || Math.abs(dv) <= 1e-6 && dist(f, h) < dist(tgt, h)) tgt = f;
          }
          if (tgt !== h.tgt) hit("ct_" + k + (sign > 0 ? "Min" : "Max"));
          return { tgt, best: dist(tgt, h) };
        }
        while (t < (opt.maxT || MAX_T) && conQuan(1) && conQuan(2)) {
          t += DT;
          vaoThay();
          for (const h of heroes) if (h.du) {
            for (const s of h.sks) s.cd -= DT;
          } else tickEffects(h);
          for (const h of heroes) {
            if (h.dead || h.du) continue;
            const foes = enemiesOf(h);
            if (!foes.length) break;
            h.cd -= DT;
            for (const s of h.sks) s.cd -= DT;
            if (h.effs.some((e) => DISABLE.has(e.type) && !e.soft)) continue;
            const pick = pickTarget(h, foes);
            if (!pick) continue;
            let { tgt, best } = pick;
            if (best > h.Range) {
              h.chaseT = (h.chaseT || 0) + DT;
              if (h.chaseT > 2) {
                const o = foes.find((f) => dist(f, h) <= h.Range);
                if (o) {
                  tgt = o;
                  best = dist(o, h);
                  hit("ct_tam");
                }
              }
            } else if (tgt === pick.tgt) h.chaseT = 0;
            h.tgt = tgt;
            let daRa = false;
            if (h.cd <= 0 && !has(h, E.PHONG_CHIEU)) for (const s of h.sks.filter((x) => x.cd <= 0).sort((a, b) => a.luc - b.luc)) {
              const cost = (s.c.TieuHao || 0) * (h.tr.tuLa ? 1 - h.tr.tuLa[1] / 100 : 1);
              if (h.MP < cost) {
                if (h.MPMax >= cost) break;
                continue;
              }
              h.sk = s;
              h.vcs = s.vcs;
              let sTgt = tgt, sBest = best;
              if (s.vcs) {
                const r = skillPlan(h, foes, tgt);
                if (!r) continue;
                sTgt = r.tgt;
                sBest = dist(sTgt, h);
              }
              if (s.c.CongKichStr === "PHU_TRO" || sBest <= Math.max(h.Range, (s.c.TamSuDung || 300) / 100)) {
                s.luc = t;
                castSkill(h, sTgt, foes);
                daRa = true;
                break;
              }
            }
            if (daRa) continue;
            if (best > h.Range) {
              const step = Math.min(h.MS * DT, best - h.Range * 0.9);
              let dx = (tgt.X - h.X) / best, dz = (tgt.Z - h.Z) / best;
              for (const o of heroes) {
                if (o === h || o.dead || o.du || o.TeamID !== h.TeamID) continue;
                const ox = h.X - o.X, oz = h.Z - o.Z, od = Math.hypot(ox, oz) || 0.01;
                if (od < SEP) {
                  const k = (SEP - od) / SEP * 1.5, sg = h.HID % 2 ? 1 : -1;
                  dx += ox / od * k - oz / od * k * 0.8 * sg;
                  dz += oz / od * k + ox / od * k * 0.8 * sg;
                }
              }
              const n = Math.hypot(dx, dz) || 1, ux = dx / n, uz = dz / n;
              const mv = h.mv;
              h.lastAtk = null;
              if (!mv || t - mv.t >= MOVE_GAP - 1e-6 || ux * mv.ux + uz * mv.uz < 0.94) {
                states.push({ T: R(t), SD: { HID: h.HID, S: S.MOVE, ...pos(h) } });
                h.mv = { t, ux, uz };
              }
              h.X += ux * step;
              h.Z += uz * step;
              h.X = Math.max(-6, Math.min(6, h.X));
              h.Z = Math.max(-8, Math.min(8, h.Z));
            } else if (h.cd <= 0 && !h.effs.some((e) => e.soft)) {
              basicAttack(h, tgt);
            } else if (h.mv) {
              h.mv = null;
              states.push({ T: R(t), SD: { HID: h.HID, S: S.IDLE, ...pos(h) } });
            }
          }
        }
        states.sort((a, b) => a.T - b.T);
        const dauNoi = !opt.maxT && conQuan(1) && conQuan(2);
        const luc = (tid) => heroes.filter((h) => !h.dead && h.TeamID === tid).reduce((a, h) => a + h.HP + h.MP, 0);
        if (dauNoi) states.push({ T: R(t + 0.1), DauNoi: true }, { T: R(t + 2), DauNoiXong: true });
        const win = dauNoi ? luc(1) >= luc(2) ? 1 : 2 : conQuan(1) && !conQuan(2) ? 1 : 2;
        const teamInfo = (tid, name) => ({
          Name: name,
          Winner: win === tid,
          SoSao: win === tid ? 3 : 0,
          TongDamage: dmgTotal[tid],
          KhiThe: khi[tid - 1],
          GID: tid === 1 ? 1 : 0,
          HeroDataList: heroes.filter((h) => h.TeamID === tid).map((h) => ({ HID: h.HID, RID: h.HID, HPMax: R(h.HPMax), MauConLai: R(h.HP) }))
        });
        return {
          replay: {
            Team1Data: teamInfo(1, opt.name1 || "test1"),
            Team2Data: teamInfo(2, opt.name2 || ""),
            SpawnInfoList: spawn,
            States: states,
            Type: opt.type || 0,
            Winner: win,
            DauNoiLuc: dauNoi,
            NoiLuc: dauNoi ? [R(luc(1)), R(luc(2))] : null,
            isNull: false
          },
          win,
          duration: t,
          effCount: huId,
          procs: stat,
          healTotal
        };
      }
      module.exports = { simulate, stats };
    }
  });

  // handlers.js
  var require_handlers = __commonJS({
    "handlers.js"(exports, module) {
      require_gio_vn();
      var gioKet = require_gio_ket();
      var ngayLuot = require_ngay_luot();
      var DE_AI = [0.4, 0.85, 0.85, 0.85, 0.85, 0.85, 0.8, 0.75, 0.65, 0.6];
      var heSoDe = (i) => DE_AI[i] ?? 0.5;
      globalThis.heSoDe = heSoDe;
      var fs = require_fs();
      var path = require_path();
      var ACC = String(globalThis.__mvlAcc || "test1").toLowerCase().replace(/[^a-z0-9_]/g, "").slice(0, 24) || "test1";
      var DB = path.join("S:/", "data", ACC + ".json");
      var LA_GM = ACC === "test1" || (globalThis.__mvlGmAcc || []).includes(ACC);
      var T0 = "2026-01-01T00:00:00";
      var soORaTran = (lv) => lv < 2 ? 2 : lv < 6 ? 3 : lv < 11 ? 4 : lv < 16 ? 5 : lv < 21 ? 6 : lv <= 25 ? 7 : 8;
      function chuanRaTran(user) {
        const dh = user.DoiHinh, mo = soORaTran((user.Gamer || {}).Level || 1), co = new Set(user.HeroList.map((h) => h.HID)), da = /* @__PURE__ */ new Set();
        const cu = (dh.ListRaTran || []).slice(0, 8).map((h) => h > 0 && co.has(h) && !da.has(h) ? (da.add(h), h) : 0);
        const L = [];
        for (let i = 0; i < 8; i++) L.push(i < mo ? cu[i] || 0 : -1);
        cu.slice(mo).filter((h) => h > 0).forEach((h) => {
          const j = L.indexOf(0);
          if (j >= 0) L[j] = h;
        });
        if (!L.some((h) => h > 0) && user.HeroList[0]) L[0] = user.HeroList[0].HID;
        dh.ListRaTran = L;
        return L;
      }
      function defaults() {
        return {
          Gamer: {
            ID: 1,
            UserName: ACC,
            DisplayName: ACC,
            Level: 1,
            Vip: 0,
            Vang: 1e3,
            Bac: 1e5,
            Exp: 0,
            ExpMax: 100,
            GhiChu: "",
            GhiChuTrongNgay: "",
            KhiThe: 0,
            curThuCuoi: 0,
            curThanThu: 0,
            memId: 0,
            BoostExpTurn: 0,
            NextTimeJoinLM: T0,
            BatCocTime: T0,
            ThachDauTime: T0,
            ResetAnTromTime: T0,
            LastTimeJoinLienMinh: T0,
            KyNgoCaoNhan: [],
            KyNgoBanDo: [],
            KyNgoBangHuu: [],
            KyNgoThuongNhan: [],
            KyNgoTyThi: [],
            ThangThachDauList: [],
            VongQuayDataStr: "",
            BacMayManPoint: "",
            ListCuuThuBaoKho: ""
          },
          GiaTriThoiGian: {
            TheLuc: 100,
            LuotBatCoc: 0,
            lastTimeHoiTheLuc: T0,
            layNhanVat1Time: T0,
            layNhanVat2Time: T0,
            layNhanVat3Time: T0,
            layNhanVat1Num: 0,
            lastTimeLogin: T0,
            lastTimeLogout: T0,
            registerTime: T0,
            LastTimeDanhNhanhGH: T0,
            BatThoTime: T0
          },
          LuanKiem: { Hang: 1e4, DiemTichLuy: 0, LastTimeGetDiem: T0, LuotLuanKiem: 0, RewardTopMask: 0 },
          // LuotLuanKiem = so luot DA danh
          DanhHieu: {},
          DoiHinh: { ListRaTran: [], ListHoTro: [], ListThienCang: [] },
          ServerInfo: {
            ID: 1,
            CumServerID: 1,
            Name: "Offline",
            HighlightMsg: "",
            LoginMgs: [],
            LockTinhNang: "",
            GoiVatPham: "",
            NapKnbImgUrl: "",
            TimeStartSieuCup: T0,
            PhanThuongTopLanhDia: [],
            PhanThuongTopNienThu: []
          },
          ThuCuoi: { ThuCuoiList: [] },
          LinhDuocInfo: {
            StealCount: 0,
            DailySeedCount: 0,
            LinhDuocAnTromList: [],
            LinhDuocActivity: [],
            LinhDuocLandList: [1, 2, 3, 4, 5, 6].map((i) => ({ ID: i, CurLinhDuoc: 0, StartGrowTime: T0, Quantity: 0, GID: 1, ServerID: 1 }))
          },
          LeagueInfo: {
            LeagueStartTime: T0,
            PlayerList: [],
            LeagueMatchList: [],
            PhanThuongList: [],
            scheduleAnnounce: "",
            roundAnnounce: "",
            tableAnnounce: "",
            seasonAnnounce: "",
            curRound: 0,
            roundTime: T0,
            resultTime: T0,
            SubmitAvaiable: false,
            relegatedCount: 0,
            promotedCount: 0
          },
          HeroList: [],
          VoCongList: [],
          TrangBiList: [],
          MailList: [],
          ListVCSetting: [],
          NguyenKhiList: [],
          VatPhamTieuThuList: [],
          ManhTrangBiList: [],
          ManhVoCongList: [],
          HuyenKhiList: [],
          ChienHonList: [],
          CostumeList: [],
          BanBeList: [],
          CuuThuList: [],
          HonNhanVatList: [],
          DanhSon: [],
          GiangHo: [],
          GiangHoTinhAnh: [],
          ListThanThu: [],
          ListThienMaLenh: []
        };
      }
      function fill(dst, src) {
        for (const k of Object.keys(src)) {
          if (dst[k] === void 0) dst[k] = src[k];
          else if (src[k] && typeof src[k] === "object" && !Array.isArray(src[k]) && dst[k] && typeof dst[k] === "object") fill(dst[k], src[k]);
        }
        return dst;
      }
      var CFG_NV = null;
      function cfgNV(name) {
        if (!CFG_NV) {
          try {
            CFG_NV = JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_nhanvat.json"), "utf8"));
          } catch {
            CFG_NV = {};
          }
        }
        return CFG_NV[name] || { Menh: 100, MenhTT: 5, Ngoai: 100, NgoaiTT: 5, ThanPhap: 100, ThanPhapTT: 5, Noi: 100, NoiTT: 5, BAS: 1.5, BMS: 300, Range: 200 };
      }
      var CFG_GH = null;
      function cfgGH() {
        if (!CFG_GH) {
          try {
            CFG_GH = JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_giangho.json"), "utf8"));
          } catch {
            CFG_GH = [];
          }
        }
        return CFG_GH;
      }
      var CFG_TB = null;
      function cfgTB() {
        if (!CFG_TB) {
          try {
            CFG_TB = JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_trangbi.json"), "utf8"));
          } catch {
            CFG_TB = {};
          }
        }
        return CFG_TB;
      }
      var CFG_VC = null;
      function cfgVC() {
        if (!CFG_VC) {
          try {
            CFG_VC = JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_vocong.json"), "utf8"));
          } catch {
            CFG_VC = {};
          }
        }
        return CFG_VC;
      }
      var VCT = null;
      function vcType(s) {
        if (!VCT) {
          try {
            VCT = JSON.parse(fs.readFileSync(path.join("S:/", "data", "enum_vctype.json"), "utf8"));
          } catch {
            VCT = {};
          }
        }
        return VCT[s] || 0;
      }
      function chuyenBoiDuongCS(h) {
        const K = ["MenhBoiDuong", "NgoaiBoiDuong", "ThanBoiDuong", "KhiBoiDuong"];
        if (!K.some((k) => h[k] > 0)) return false;
        h.BoiDuongCS = K.map((k, i) => ((h.BoiDuongCS || [])[i] || 0) + (h[k] || 0));
        for (const k of K) h[k] = 0;
        delete h.BoiDuongCho;
        return true;
      }
      function chiSo(hero) {
        const c = cfgNV(hero.Name), lv = (hero.Level || 1) - 1;
        if (!hero.VoCong1Name) hero.VoCong1Name = vcType(c.VoCongMacDinhStr);
        for (const k of ["Menh", "Ngoai", "ThanPhap", "Noi"]) hero[k] = Math.round(c[k] + c[k + "TT"] * lv);
        ["MenhBoiDuong", "NgoaiBoiDuong", "ThanBoiDuong", "KhiBoiDuong"].forEach((k, i) => {
          hero[k] = hero[k] || 0;
          hero[["Menh", "Ngoai", "ThanPhap", "Noi"][i]] += hero[k];
        });
        if (Array.isArray(hero.BoiDuongCS)) ["Menh", "Ngoai", "ThanPhap", "Noi"].forEach((k, i) => {
          hero[k] += hero.BoiDuongCS[i] || 0;
        });
        if (hero.ThienMaBuf > 0) {
          const k = ["Menh", "Ngoai", "ThanPhap", "Noi"][c.ChiSoThienMaBuf | 0];
          if (k) hero[k] += hero.ThienMaBuf;
        }
        hero.MaxExp = heroMaxExp(hero, c);
        hero.ChiSoGoc = { Menh: hero.Menh, Ngoai: hero.Ngoai, ThanPhap: hero.ThanPhap, Noi: hero.Noi, BAS: c.BAS, BMS: c.BMS, Range: c.Range };
        return hero;
      }
      var EXP_NV = null;
      var nvMaxLv = () => {
        heroMaxExp({ Level: 1 }, {});
        return EXP_NV.length;
      };
      function heroMaxExp(hero, c = cfgNV(hero.Name)) {
        if (!EXP_NV) {
          try {
            EXP_NV = JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_other.json"), "utf8")).NhanVatMaxExp;
          } catch {
          }
          if (!(EXP_NV && EXP_NV.length)) EXP_NV = JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_exp_nhanvat.json"), "utf8"));
        }
        const lv = Math.max(1, Math.min(hero.Level || 1, EXP_NV.length));
        return Math.max(1, Math.round((EXP_NV[lv - 1] || 1) * (c.HeSoExp || 100)));
      }
      function newHero(hid, name) {
        return {
          HID: hid,
          GID: 1,
          Name: name,
          Level: 1,
          Exp: 0,
          MaxExp: 100,
          CostumeID: 0,
          VoCong1Level: 1,
          VoCong2ID: 0,
          VoCong3ID: 0,
          VoCong4ID: 0,
          VuKhiID: 0,
          MuID: 0,
          AoGiapID: 0,
          TrangSucID: 0,
          NguyenKhi1ID: 0,
          NguyenKhi2ID: 0,
          NguyenKhi3ID: 0,
          NguyenKhi4ID: 0,
          NguyenKhi5ID: 0,
          NguyenKhi6ID: 0,
          ThienMaLenhID1: 0,
          ThienMaLenhID2: 0,
          ThienMaBuf: 0,
          CapDotPha: 0,
          BeQuan: 0,
          ChuyenSinh: 0,
          TrangThai: { ChienThuat: 0, BaoVeDongDoi: 0, TanCongSlotList: [] }
        };
      }
      function tbFill(tb) {
        delete tb.LoaiEff;
        delete tb.GiaTriTichLuy;
        delete tb.EffVal;
        return fill(tb, {
          TinhLuyenLevel: 0,
          TinhLuyenExp: 0,
          HoangKim: 0,
          MenhBoiDuong: 0,
          NgoaiBoiDuong: 0,
          ThanBoiDuong: 0,
          KhiBoiDuong: 0,
          Effect: [],
          EffecTichLuy: 0,
          Ngoc1Name: "",
          Ngoc1Lvl: 0,
          Ngoc2Name: "",
          Ngoc2Lvl: 0,
          Ngoc3Name: "",
          Ngoc3Lvl: 0
        });
      }
      var GM = !LA_GM ? null : {
        TestVC: false,
        TestHeal: false,
        FoeMul: 1,
        DropMul: 1,
        FullTrangBi: true,
        TrangBiLevel: 50,
        FullVoCong: true,
        VoCongLevel: 10,
        Level: 150,
        ExpMax: 818950,
        Vip: 15,
        Vang: 99999999,
        Bac: 999999999,
        HeroLevel: 150,
        TheLuc: 999,
        FullVatPham: {
          VP_NGOC_DO: 2e4,
          VP_NGOC_XANH: 2e4,
          VP_NGOC_VANG: 2e4,
          VP_NGOC_TIM: 2e4,
          VP_HUYEN_THIET_THACH: 2e4,
          VP_TAY_LUYEN_THACH: 5e3,
          VP_DUNG_LUYEN_THACH: 2e3,
          VP_TAY_TUY_DAN: 2e3,
          VP_TINH_KIM: 500,
          VP_NGU_SAC_BAO_THACH: 5e3
        },
        ManhMoiMon: 4e3
      };
      function tlnMoc() {
        const B = (n) => ({ Name: "BAC", Count: n, Level: 1, ID: 0, Loai: 0 }), V = (k, n) => ({ Name: k, Count: n, Level: 1, ID: 0, Loai: 4 });
        return {
          thang: [
            [1e3, [B(5e5), V("VP_BOI_DUONG_DAN", 50)]],
            [5e3, [V("VP_HOP_VANG", 5), V("VP_BOI_DUONG_DAN", 100)]],
            [1e4, [V("VP_THAN_VUONG_TINH_HUYET", 5), V("VP_HOP_VANG", 10), V("VP_RUONGTHAN_BOSUNG14", 10)]],
            [3e4, [V("VP_TAY_TUY_DAN", 10), V("VP_HOP_VANG", 20), V("VP_RUONGTHAN_BOSUNG14", 20)]],
            [6e4, [V("VP_THAN_VUONG_TINH_HUYET", 20), V("VP_HOP_PHUC_VU_LAN", 20), V("VP_RUONGTHAN_BOSUNG14", 30)]],
            [1e5, [{ Name: "NV_DONG_PHUONG_BAT_BAI", Count: 50, Level: 1, ID: 0, Loai: 5 }, V("VP_HOP_VANG", 50), V("VP_RUONGTHAN_BOSUNG14", 50)]]
          ],
          tieu: [
            [1e3, [B(1e6), V("VP_BOI_DUONG_DAN", 50)]],
            [5e3, [V("VP_HOP_VANG", 5), V("VP_LINH_DAN_2", 5)]],
            [2e4, [V("VP_THAN_VUONG_TINH_HUYET", 5), V("VP_HOP_VANG", 10)]],
            [5e4, [V("VP_TAY_TUY_DAN", 10), V("VP_HOP_PHUC_VU_LAN", 10), V("VP_RUONGTHAN_BOSUNG14", 20)]],
            [1e5, [V("VP_THAN_VUONG_TINH_HUYET", 20), V("VP_HOP_VANG", 30), V("VP_RUONGTHAN_BOSUNG14", 30)]],
            [2e5, [{ Name: "NV_DONG_PHUONG_BAT_BAI", Count: 50, Level: 1, ID: 0, Loai: 5 }, V("VP_HOP_PHUC_VU_LAN", 30), V("VP_RUONGTHAN_BOSUNG14", 50)]]
          ],
          ngay: [
            [100, [B(2e5), V("VP_LINH_DAN_2", 2)]],
            [500, [V("VP_BOI_DUONG_DAN", 30)]],
            [1e3, [V("VP_HOP_BAC", 5), V("VP_BOI_DUONG_DAN", 50)]],
            [3e3, [V("VP_HOP_VANG", 3), V("VP_HUA_NGUYEN", 3)]],
            [5e3, [V("VP_THAN_VUONG_TINH_HUYET", 3), V("VP_HOP_VANG", 5), V("VP_RUONGTHAN_BOSUNG14", 5)]]
          ]
        };
      }
      function tltDem(u) {
        const g = u && u.Gamer;
        if (!g) return;
        const v = g.Vang || 0;
        if (typeof u.TLTv === "number" && v < u.TLTv) g.DiemTichLuyTieu = (g.DiemTichLuyTieu || 0) + (u.TLTv - v);
        u.TLTv = v;
      }
      function tlnRec(user) {
        const now = /* @__PURE__ */ new Date(), y = now.getUTCFullYear(), mo = now.getUTCMonth(), thang = now.toISOString().slice(0, 7), g = user.Gamer, M = tlnMoc();
        if (user.TLNsv && user.TLNsv !== thang) {
          g.DiemTichLuyNap = 0;
          g.TichLuyNapFlag = 0;
          g.DiemTichLuyTieu = 0;
          g.TichLuyTieuFlag = 0;
        }
        user.TLNsv = thang;
        if (!user.TLNx10) {
          user.TLNx10 = 1;
          g.DiemTichLuyNap = (g.DiemTichLuyNap || 0) * 10;
        }
        const iso = (ms) => new Date(ms).toISOString().slice(0, 19), d0 = Date.UTC(y, mo, now.getUTCDate());
        const ds = (L) => L.map(([v, pt]) => ({ GiaTri: v, ListPhanThuong: pt }));
        user.ServerInfo.TichLuyNapConfig = { ListMocNap: ds(M.thang), ThoiGianBatDau: iso(Date.UTC(y, mo, 1)), ThoiGianKetThuc: iso(Date.UTC(y, mo + 1, 1) - 1e3) };
        user.ServerInfo.TichLuyTieuConfig = { ListMocTieu: ds(M.tieu), ThoiGianBatDau: iso(Date.UTC(y, mo, 1)), ThoiGianKetThuc: iso(Date.UTC(y, mo + 1, 1) - 1e3) };
        if (user.TLTv === void 0) user.TLTv = g.Vang || 0;
        tltDem(user);
        user.ServerInfo.TichLuyNapHangNgayConfig = { ListMocNap: ds(M.ngay), ThoiGianBatDau: iso(d0), ThoiGianKetThuc: iso(d0 + 864e5 - 1e3) };
      }
      function luuAnToan(file, text) {
        const tmp = file + ".tmp";
        fs.writeFileSync(tmp, text);
        if (fs.existsSync(file)) {
          try {
            fs.copyFileSync(file, file + ".bak");
          } catch {
          }
        }
        fs.renameSync(tmp, file);
      }
      var GH_GA = 20;
      function ghGaSan(rec, gh) {
        const n = ((gh || {}).NhiemVuList || []).length;
        if (rec.HoanThanh === 1 && n && rec.NhiemVu.length >= n && rec.NhiemVu.slice(0, n).every((x) => x && x.S >= 3)) rec.HoanThanh = 2;
      }
      function manhTen(name) {
        return /^M/.test(name) && !cfgTB()[name] && cfgTB()[name.slice(1)] ? name.slice(1) : name;
      }
      function loadDb() {
        let user = {};
        if (fs.existsSync(DB)) {
          try {
            user = JSON.parse(fs.readFileSync(DB, "utf8"));
          } catch (e) {
            try {
              user = JSON.parse(fs.readFileSync(DB + ".bak", "utf8"));
              console.log("!! " + ACC + ".json hong, dung ban .bak");
            } catch {
              throw new Error("File save " + ACC + ".json bi hong va khong co ban .bak doc duoc. Khoi phuc tu thu muc backups.");
            }
          }
        }
        for (const k of ["ID", "UserName", "DisplayName", "Level", "Vip", "Vang", "Bac", "Exp", "ExpMax", "GhiChu", "GhiChuTrongNgay"])
          if (k in user) {
            user.Gamer = user.Gamer || {};
            if (!(k in user.Gamer)) user.Gamer[k] = user[k];
            delete user[k];
          }
        delete user.Ngua;
        fill(user, defaults());
        chuanRaTran(user);
        for (const h of user.HeroList || []) if (h.ThienMaBuf > 0 && !h.tmGoc) {
          chiSo(h);
          h.tmGoc = 1;
        }
        if (!user.gioVN) {
          const L = require_gio_vn().LECH, re = /^(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d)/;
          const doi = (o, sau) => {
            if (!o || typeof o !== "object" || sau > 12) return;
            for (const k of Object.keys(o)) {
              const v = o[k];
              if (typeof v === "string") {
                const m = v.match(re);
                if (m && +v.slice(0, 4) >= 2e3) {
                  const t = Date.parse(m[1] + "Z");
                  if (t) o[k] = new Date(t + L).toISOString().slice(0, 19) + v.slice(19);
                }
              } else if (typeof v === "number" && v > 16e11 && v < 22e11) o[k] = v + L;
              else if (typeof v === "object") doi(v, sau + 1);
            }
          };
          doi(user, 0);
          user.gioVN = 1;
        }
        if (!user.ghBoss) {
          for (const L of [user.GiangHo, user.GiangHoTinhAnh]) for (const r of L || []) {
            const n = ((cfgGH()[r.GiangHoIdx] || {}).NhiemVuList || []).length;
            const b = n && (r.NhiemVu || [])[n - 1];
            r.HoanThanh = b && b.S > 0 ? 1 : 0;
          }
          user.ghBoss = 1;
        }
        for (const L of [user.GiangHo, user.GiangHoTinhAnh]) for (const r of L || []) ghGaSan(r, cfgGH()[r.GiangHoIdx]);
        if (Array.isArray(user.ManhTrangBiList) && user.ManhTrangBiList.some((m) => m.Name !== manhTen(m.Name))) {
          const gop = [];
          for (const m of user.ManhTrangBiList) {
            m.Name = manhTen(m.Name);
            const x = gop.find((y) => y.Name === m.Name);
            if (x) x.Quantity += m.Quantity;
            else gop.push(m);
          }
          user.ManhTrangBiList = gop;
        }
        for (const h of user.HeroList || []) {
          const tong = (h.Level || 1) * 15 + (h.TiemLucBoSung || 0) + (h.ThienMaBuf || 0), bd = (h.MenhBoiDuong || 0) + (h.NgoaiBoiDuong || 0) + (h.ThanBoiDuong || 0) + (h.KhiBoiDuong || 0);
          if (bd > tong && chuyenBoiDuongCS(h)) chiSo(h);
        }
        Object.assign(user.GiaTriThoiGian, { AutoAiBat: 1, AutoAiTheLuc: 0, AutoAiTheLucTA: 0, AutoAiMax: 50, AutoAiLevel: 1, AutoAiVip: 0, AutoAiTinhAnh: 0 });
        const dh = user.DoiHinh;
        for (const [k, n] of [["ListHoTro", 8], ["ListThienCang", 14]]) {
          dh[k] = (dh[k] || []).slice(0, n);
          while (dh[k].length < n) dh[k].push(-1);
        }
        for (let i = 1; i <= 8; i++) if (!(dh["CuongHoa_Slot" + i] >= 1)) dh["CuongHoa_Slot" + i] = 1;
        if (dh.BatQuaiTranType === void 0) dh.BatQuaiTranType = 0;
        if (user.ThuCuoi.ThuCuoiList.length && !user.Gamer.GhiChu.includes("ChonNguaLanDau;")) user.Gamer.GhiChu += "ChonNguaLanDau;";
        {
          const ngay = ngayLuot(user);
          if (user.NGsv !== ngay) {
            user.NGsv = ngay;
            user.Gamer.GhiChuTrongNgay = "";
            user.Gamer.NapHangNgay = 0;
            user.Gamer.HuaNguyenCount = 0;
          }
        }
        tlnRec(user);
        if (!user.LienMinhCaNhan) user.LienMinhCaNhan = { CongHien: 0, CongHienLienMinh: 0, NhiemVuList: [], RequestList: [], FreeCongHien: true };
        if (!user.ServerInfo.TayVucThuongNhanConfig) user.ServerInfo.TayVucThuongNhanConfig = { ThoiGianBatDau: "2026-01-01T00:00:00", ThoiGianKetThuc: "2099-01-01T00:00:00" };
        for (const [k, v] of [["ThanThuFreeIslands", 3], ["ThanThuIslandStep", 10], ["ThanThuAutoStep", 10]]) if (user.ServerInfo[k] == null) user.ServerInfo[k] = v;
        if (!Array.isArray(user.ListThanThu)) user.ListThanThu = [];
        if (user.Gamer.curThanThu > 0 && !user.ListThanThu.some((p) => p.ID === user.Gamer.curThanThu)) user.Gamer.curThanThu = 0;
        if (GM) {
          Object.assign(user.Gamer, { Level: GM.Level, ExpMax: GM.ExpMax, Vip: Math.max(user.Gamer.Vip || 0, GM.Vip), Vang: Math.max(user.Gamer.Vang || 0, GM.Vang), Bac: GM.Bac });
          user.GiaTriThoiGian.TheLuc = GM.TheLuc;
          for (const x of user.HeroList) x.Level = GM.HeroLevel;
          if (GM.FullVoCong) {
            const have = new Set(user.VoCongList.map((v) => v.Name));
            let id = Math.max(0, ...user.VoCongList.map((v) => v.ID));
            for (const code of Object.keys(cfgVC())) if (!have.has(code))
              user.VoCongList.push({ ID: ++id, Type: vcType(code), Level: GM.VoCongLevel, GID: 1, Name: code, HID: 0, ThamNgoExp: 0, ThienThu: 0 });
            const h0 = user.HeroList[0];
            if (h0) {
              const pick = (loai) => user.VoCongList.find((v) => v.HID === 0 && (cfgVC()[v.Name] || {}).LoaiSach === loai);
              for (const [slot, loai] of [["VoCong2ID", "CHIEU_THUC"], ["VoCong3ID", "BO_PHAP"], ["VoCong4ID", "NOI_CONG"]]) {
                if (!h0[slot]) {
                  const v = pick(loai);
                  if (v) {
                    v.HID = h0.HID;
                    h0[slot] = v.ID;
                  }
                }
              }
            }
          }
        }
        if (GM && GM.FullTrangBi && !(user.Gamer.GhiChu || "").includes("FullTrangBi;")) {
          user.Gamer.GhiChu = (user.Gamer.GhiChu || "") + "FullTrangBi;";
          const have = new Set(user.TrangBiList.map((v) => v.Name));
          let id = Math.max(0, ...user.TrangBiList.map((v) => v.ID));
          for (const code of Object.keys(cfgTB())) if (!have.has(code))
            user.TrangBiList.push(tbFill({ ID: ++id, GID: 1, HID: 0, Name: code, Level: GM.TrangBiLevel || 1 }));
        }
        if (GM && GM.FullVatPham && !user.Gamer.GhiChu.includes("FullVatPham;")) {
          user.Gamer.GhiChu += "FullVatPham;";
          const give = (list, name, n) => {
            const L = user[list];
            let x = L.find((v) => v.Name === name);
            if (!x) {
              x = { ID: 1 + Math.max(0, ...L.map((v) => v.ID)), GID: 1, Name: name, Quantity: 0 };
              L.push(x);
            }
            x.Quantity += n;
          };
          for (const [k, n] of Object.entries(GM.FullVatPham)) give("VatPhamTieuThuList", k, n);
          for (const code of Object.keys(cfgTB())) give("ManhTrangBiList", code, GM.ManhMoiMon || 0);
        }
        user.TrangBiList.forEach(tbFill);
        if (GM && !user.Gamer.GhiChu.includes("FullBatQuai;")) {
          user.Gamer.GhiChu += "FullBatQuai;";
          const L = user.VatPhamTieuThuList;
          let x = L.find((v) => v.Name === "VP_BAT_QUAI_TRAN_DO");
          if (!x) {
            x = { ID: 1 + Math.max(0, ...L.map((v) => v.ID)), GID: 1, Name: "VP_BAT_QUAI_TRAN_DO", Quantity: 0 };
            L.push(x);
          }
          x.Quantity += 100;
        }
        if (GM && !user.Gamer.GhiChu.includes("FullTanHon;")) {
          user.Gamer.GhiChu += "FullTanHon;";
          const L = user.HonNhanVatList = user.HonNhanVatList || [];
          for (const h of user.HeroList) {
            let x = L.find((v) => v.Name === h.Name);
            if (!x) {
              x = { GID: 1, ID: 1 + Math.max(0, ...L.map((v) => v.ID)), Name: h.Name, Quantity: 0 };
              L.push(x);
            }
            x.Quantity += 500;
          }
        }
        if (GM && !user.Gamer.GhiChu.includes("FullThienMa;")) {
          user.Gamer.GhiChu += "FullThienMa;";
          const L = user.VatPhamTieuThuList;
          for (const [name, n] of [["VP_NGUYEN_KHI_DAN", 2e5], ["VP_THIEN_MA_TAN_PHIEN", 2e3], ["VP_HOANG_KIM_TIEU_DAO", 2e3], ["VP_HUYET_NGOC", 5e4], ["VP_THAN_HUYET_THACH", 2e3], ["VP_THAN_VUONG_TINH_HUYET", 500]]) {
            let x = L.find((v) => v.Name === name);
            if (!x) {
              x = { ID: 1 + Math.max(0, ...L.map((v) => v.ID)), GID: 1, Name: name, Quantity: 0 };
              L.push(x);
            }
            x.Quantity += n;
          }
        }
        if (GM && !user.Gamer.GhiChu.includes("FullKyNgo;")) {
          user.Gamer.GhiChu += "FullKyNgo;";
          const di = new Date(Date.now() + 24 * 3600 * 1e3).toISOString().slice(0, 19);
          user.Gamer.KyNgoTyThi = [0, 1, 2, 3].map((l) => ({ Loai: l, GioDi: di }));
        }
        if (GM && !user.Gamer.GhiChu.includes("FullKyNgo2;")) {
          user.Gamer.GhiChu += "FullKyNgo2;";
          const t = Date.now(), iso = (ms) => new Date(ms).toISOString().slice(0, 19);
          user.Gamer.KyNgoCaoNhan = [{ Exp: 3e5, Loai: 2, X: 0, Time: iso(t) }];
          user.Gamer.KyNgoBanDo = [{ Loai: 3, Time: iso(t) }];
          user.Gamer.KyNgoThuongNhan = [{ TenVP: "VP_TRUYEN_CONG_2", Gia: 1e3, GioDi: iso(t + 24 * 36e5) }];
          user.Gamer.KyNgoBangHuu = [{ Ten: "NV_DIEP_CO_THANH", Time: iso(t + 24 * 36e5), Gia: 2e3 }];
        }
        if (GM && !user.Gamer.GhiChu.includes("FullChienHon;")) {
          user.Gamer.GhiChu += "FullChienHon;";
          const L = user.VatPhamTieuThuList;
          for (const [name, n] of [["VP_TIEN_LINH_DAN", 2e4], ["VP_CHIEN_THAN_DAN", 1e3], ["VP_HUYEN_NGUYEN_DAN", 1e3], ["VP_DICH_CAN_DAN", 2e3], ["VP_HUYEN_THAN_LENH", 1e3]]) {
            let x = L.find((v) => v.Name === name);
            if (!x) {
              x = { ID: 1 + Math.max(0, ...L.map((v) => v.ID)), GID: 1, Name: name, Quantity: 0 };
              L.push(x);
            }
            x.Quantity += n;
          }
        }
        const homNay = ngayLuot(user);
        if (user.Gamer.NgayLuotGH !== homNay) {
          user.Gamer.NgayLuotGH = homNay;
          for (const r of user.GiangHo) for (const x of r.NhiemVu || []) x.T = 0;
        }
        user.HeroList = user.HeroList.map((x) => chiSo(fill(x, newHero(x.HID, x.Name))));
        (user.DoiHinh ? user.DoiHinh.ListRaTran : []).forEach((hid, i) => {
          const h = user.HeroList.find((x) => x.HID === hid);
          if (h && !h.DHPosY) {
            h.DHPosX = [0.4, 0, -0.4][i % 3];
            h.DHPosY = 0.3 + Math.floor(i / 3) * 0.35;
          }
        });
        return { user, save() {
          tltDem(this.user);
          fs.mkdirSync(path.dirname(DB), { recursive: true });
          luuAnToan(DB, JSON.stringify(this.user, null, 1));
        } };
      }
      module.exports = ({ send: send0, log, PORT }) => {
        const tick = () => Date.now() * 1e4 + 621355968e9;
        const danTick = (o, laUI, sau = 0) => {
          if (!o || typeof o !== "object" || Array.isArray(o) || sau > 3) return;
          if (laUI) o.ServerTimeTick = tick();
          for (const k of Object.keys(o)) if (o[k] && typeof o[k] === "object" && !Array.isArray(o[k])) danTick(o[k], /^(update(user)?(info|data)|userinforesponse|userinfo|uinfo|lanhdia|info)$/i.test(k), sau + 1);
        };
        let sendOk = false;
        const send = (ws, m, d) => {
          if (ws && ws.__chan) return ws.__chan(m, d);
          if (d && d.ErrorCode === 0) sendOk = true;
          try {
            danTick(d, !!(d && typeof d === "object" && "Gamer" in d));
          } catch {
          }
          return send0(ws, m, d);
        };
        const db = loadDb();
        const EXP_MP = (() => {
          try {
            return JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_exp_monphai.json"), "utf8"));
          } catch {
            return [];
          }
        })();
        let CFG_OT = null;
        function cfgOT() {
          if (!CFG_OT) {
            try {
              CFG_OT = JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_other.json"), "utf8"));
            } catch {
              CFG_OT = {};
            }
          }
          return CFG_OT;
        }
        const TB_MAIN = { TS: 0, VK: 1, AG: 2, MU: 3 };
        const NGOC = { VP_NGOC_DO: 1, VP_NGOC_XANH: 2, VP_NGOC_VANG: 3, VP_NGOC_TIM: 4 };
        const NGOC_HOP = { 1: "VK", 2: "AG", 3: "TS", 4: "MU" };
        const NGOC_BUFF = { 1: ["TOC_DANH", "NgocBuffTocDoDanh"], 2: ["KHANG_CHUONG", "NgocBuffKhangChuong"], 3: ["BAO_KICH", "NgocBuffBaoKich"], 4: ["HOA_GIAI", "NgocBuffHoaGiai"] };
        const EFF = ["TANG_CONG", "TANG_MAU", "TANG_THU", "TANG_NOI", "CHINH_XAC", "KHANG_BAO", "STUN", "PHONG_CHIEU", "DINH_THAN", "BA_THE", "HO_THE", "HUT_MAU", "HOI_SINH", "BURN_MANA"];
        const EFF_POOL = { "": [0, 1, 3, 2, 4, 5], VK: [6, 7, 8, 11], AG: [9, 10], TS: [12], MU: [13] };
        const tbLoai = (tb) => tb.Name.split("_")[0];
        const tbHang = (name) => (cfgTB()[name] || {}).Hang || 1;
        const HANG_TEN = { 1: "Binh", 2: "At", 3: "Giap" };
        function gemBuff(tb, i) {
          const name = tb["Ngoc" + i + "Name"], lv = tb["Ngoc" + i + "Lvl"] || 0;
          const loai = NGOC[name];
          if (!loai || !lv) return null;
          if (NGOC_HOP[loai] === tbLoai(tb)) {
            const [k, cfg] = NGOC_BUFF[loai];
            return { loai: k, val: (cfgOT()[cfg] || [])[lv] || 0 };
          }
          return { loai: "TANG_CHI_SO", val: (cfgOT().NgocBuffChiSo || [])[lv] || 0 };
        }
        function tbFull(tb) {
          const c = cfgTB()[tb.Name];
          if (!c) return [0, 0, 0, 0];
          const base = [tb.MenhBoiDuong || 0, tb.NgoaiBoiDuong || 0, tb.ThanBoiDuong || 0, tb.KhiBoiDuong || 0];
          base[TB_MAIN[tbLoai(tb)]] += Math.trunc((c.CoSo + c.TangTruong * ((tb.Level || 1) - 1)) * (1 + (tb.HoangKim || 0)));
          let pct = 100 + 10 * (tb.TinhLuyenLevel || 0);
          for (const i of [1, 2, 3]) {
            const b = gemBuff(tb, i);
            if (b && b.loai === "TANG_CHI_SO") pct += b.val;
          }
          return base.map((v) => Math.sign(v) * Math.round(Math.abs(v) * pct / 100));
        }
        function trangBiStats(u) {
          u.TbPs = {};
          u.TbTr = {};
          const add = (k, v) => {
            u.TbPs[k] = (u.TbPs[k] || 0) + v;
          };
          for (const slot of Object.values(TB_SLOT)) {
            const tb = db.user.TrangBiList.find((t) => t.ID === u[slot]);
            if (!tb || !cfgTB()[tb.Name]) continue;
            const f = tbFull(tb);
            u.Menh += f[0];
            u.Ngoai += f[1];
            u.ThanPhap += f[2];
            u.Noi += f[3];
            for (const i of [1, 2, 3]) {
              const b = gemBuff(tb, i);
              if (!b) continue;
              if (b.loai === "TOC_DANH") add("as", b.val);
              if (b.loai === "KHANG_CHUONG") add("khangChuong", b.val);
              if (b.loai === "BAO_KICH") add("crit", b.val);
              if (b.loai === "HOA_GIAI") add("hoaGiai", b.val);
            }
            for (const e of tb.Effect || []) {
              const v = e.EffVal || 0, L = tb.Level || 1;
              switch (EFF[e.LoaiEff]) {
                case "TANG_CONG":
                  u.Ngoai += v * L / 1.5;
                  break;
                case "TANG_MAU":
                  u.Menh += v * L / 8;
                  break;
                case "TANG_THU":
                  u.ThanPhap += v * L;
                  break;
                case "TANG_NOI":
                  u.Noi += v * L / 8;
                  break;
                case "CHINH_XAC":
                  add("chinhXac", v);
                  break;
                case "KHANG_BAO":
                  add("khangBao", v);
                  break;
                case "STUN":
                  u.TbTr.stunHit = [v, 1];
                  break;
                case "PHONG_CHIEU":
                  u.TbTr.phongChieuHit = [v, 1];
                  break;
                case "DINH_THAN":
                  u.TbTr.dinhThanHit = [v, 1.5];
                  break;
                case "BA_THE":
                  u.TbTr.baThe = [v, 0.2, 0];
                  break;
                case "HO_THE":
                  u.TbTr.hoTheProc = [v];
                  break;
                // 15% ke danh minh bi giam v% toc danh 1.5s
                case "HUT_MAU":
                  u.TbTr.lifesteal = [v];
                  break;
                case "HOI_SINH":
                  u.TbTr.revive = [v, 30];
                  break;
                // mau khi hoi sinh 30%: GUESS
                case "BURN_MANA":
                  u.TbTr.burnMp = [15, v / 5];
                  break;
              }
            }
          }
        }
        let CFG_VP = null;
        function cfgVP() {
          if (!CFG_VP) {
            try {
              CFG_VP = JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_vatpham.json"), "utf8"));
            } catch {
              CFG_VP = {};
            }
          }
          return CFG_VP;
        }
        function themVP(list, name, n) {
          if (list === "ManhTrangBiList") name = manhTen(name);
          const L = db.user[list];
          let x = L.find((v) => v.Name === name);
          if (!x) {
            x = { ID: 1 + Math.max(0, ...L.map((v) => v.ID)), GID: 1, Name: name, Quantity: 0 };
            L.push(x);
          }
          x.Quantity += n;
          return x;
        }
        function soVP(list, name) {
          return (db.user[list].find((v) => v.Name === name) || {}).Quantity || 0;
        }
        function truVP(list, name, n) {
          const L = db.user[list], x = L.find((v) => v.Name === name);
          if (!x || x.Quantity < n) return false;
          x.Quantity -= n;
          if (x.Quantity <= 0) L.splice(L.indexOf(x), 1);
          return true;
        }
        function effLevels(tb) {
          var _a;
          const k = (((_a = cfgOT().ThanBinhConfig) == null ? void 0 : _a.BaseCost) || []).filter((c) => c < (tb.EffecTichLuy || 0)).length;
          const lv = [1, 1, 1];
          for (let i = 0; i < k; i++) lv[i % 3] = Math.min(10, lv[i % 3] + 1);
          return lv;
        }
        function effVal(loai, lv) {
          const t = cfgOT().ThanBinhConfig || {}, key = EFF[loai] + lv;
          const lo = (t.MinValue || {})[key] || 0, hi = (t.MaxValue || {})[key] || lo;
          return Math.round((lo + Math.random() * (hi - lo)) * 10) / 10;
        }
        function effPool(tb, exclude) {
          return [...EFF_POOL[""], ...EFF_POOL[tbLoai(tb)] || []].filter((e) => !exclude.has(e));
        }
        const pick = (a) => a[Math.floor(Math.random() * a.length)];
        const ghepCan = (name) => [5, 15, 30][tbHang(name) - 1] || 30;
        function tbNew(code, level) {
          const id = 1 + Math.max(0, ...db.user.TrangBiList.map((x) => x.ID));
          db.user.TrangBiList.push(tbFill({ ID: id, GID: 1, HID: 0, Name: code, Level: level }));
          return id;
        }
        const upTB = (extra = {}) => ({ ErrorCode: 0, Gamer: db.user.Gamer, TrangBiList: db.user.TrangBiList, VatPhamTieuThuList: db.user.VatPhamTieuThuList, ManhTrangBiList: db.user.ManhTrangBiList, HeroList: db.user.HeroList, ...extra });
        const tbErr = (ws, m, msg) => send(ws, m, { ErrorCode: 1, ErrorMessage: msg });
        const BQ_SODO = [null, "BQT_THANH_LONG", "BQT_BACH_HO", "BQT_HUYEN_VU", "BQT_CHU_TUOC"];
        const BQ_STAT = ["Menh", "Ngoai", "ThanPhap", "Noi"];
        function batQuaiPct() {
          const dh = db.user.DoiHinh, pct = Array(8).fill(10);
          const cfg = (cfgOT().BatQuaiConfig || {})[BQ_SODO[dh.BatQuaiTranType]];
          if (cfg) for (let s = 1; s <= 8; s++) {
            const loai = "MNTK".indexOf((cfg.ListSlot[s - 1] || "M")[0]);
            const arr = cfg["ChiSoSlot" + s] || [];
            const lv = dh["CuongHoa_Slot" + s] || 1, hs = lv > arr.length ? 10 : arr[lv - 1] || 10;
            if (pct[loai] === 10) pct[loai] = hs;
            else pct[loai + 4] = hs;
          }
          dh.ListHoTro.forEach((h, i) => {
            if (h === -1) pct[i] = 10;
          });
          return pct;
        }
        function batQuaiLevels() {
          const dh = db.user.DoiHinh, L = Array(8).fill(1);
          const cfg = (cfgOT().BatQuaiConfig || {})[BQ_SODO[dh.BatQuaiTranType]];
          if (cfg) for (let s = 1; s <= 8; s++) {
            const loai = "MNTK".indexOf((cfg.ListSlot[s - 1] || "M")[0]);
            const lv = dh["CuongHoa_Slot" + s] || 1;
            if (L[loai] === 1) L[loai] = lv;
            else L[loai + 4] = lv;
          }
          dh.ListHoTro.forEach((h, i) => {
            if (h === -1) L[i] = 1;
          });
          return L;
        }
        const BQ_VC = { MENH: "Menh", NGOAI: "Ngoai", THAN: "ThanPhap", KHI: "Noi" };
        function goc_HoTro(h) {
          const g = { Menh: h.Menh || 0, Ngoai: h.Ngoai || 0, ThanPhap: h.ThanPhap || 0, Noi: h.Noi || 0 };
          let n = h.ThienMaBuf || 0;
          if (n > 0) {
            const tru = (k) => {
              const x = Math.min(g[k], n);
              g[k] -= x;
              n -= x;
            };
            const k0 = ["Menh", "Ngoai", "ThanPhap", "Noi"][cfgNV(h.Name).ChiSoThienMaBuf | 0];
            if (k0) tru(k0);
            if (n > 0) {
              const G = h.ChiSoGoc || g, M = Math.max;
              const thu = G.Menh >= M(G.Ngoai, G.ThanPhap) && G.Menh >= G.Noi ? ["Ngoai", "ThanPhap", "Noi", "Menh"] : G.Ngoai >= M(G.Menh, G.ThanPhap) && G.Ngoai >= G.Noi ? ["Menh", "ThanPhap", "Noi", "Ngoai"] : G.ThanPhap >= M(G.Ngoai, G.Menh) && G.ThanPhap >= G.Noi ? ["Menh", "Ngoai", "Noi", "ThanPhap"] : G.Noi >= M(G.Ngoai, G.ThanPhap) && G.Noi >= G.Menh ? ["Menh", "Ngoai", "ThanPhap", "Noi"] : null;
              if (thu) {
                for (const k of thu.slice(0, 3)) if (n > 0) tru(k);
                if (n > 0) g[thu[3]] -= n;
              }
            }
            for (const k of Object.keys(g)) if (g[k] < 0) g[k] = 0;
          }
          return g;
        }
        function chiSoHoTro(h, lvl) {
          const r = {}, goc = goc_HoTro(h);
          for (const k of BQ_STAT) r[k] = Math.round((goc[k] || 0) * (1 + 0.1 * (h.CapDotPha || 0)));
          if (lvl >= 7) {
            const id = [h.VuKhiID, h.MuID, h.AoGiapID, h.TrangSucID].find((x) => x >= 1);
            const tb = id && db.user.TrangBiList.find((t) => t.ID === id);
            if (tb) tbFull(tb).forEach((v, j) => {
              r[BQ_STAT[j]] += v;
            });
          }
          const pct = {};
          const vcBuff = (id) => {
            const v = id && db.user.VoCongList.find((x) => x.ID === id), c = v && cfgVC()[v.Name], k = c && BQ_VC[c.BatQuaiBuff];
            if (k) pct[k] = (pct[k] || 0) + (c.BatQuaiBase || 0) + (c.BatQuaiTangTruong || 0) * ((v.Level || 1) - 1);
          };
          if (lvl >= 8) vcBuff(h.VoCong3ID);
          if (lvl >= 9) vcBuff(h.VoCong4ID);
          for (const [k, p] of Object.entries(pct)) r[k] += p / 100 * (h[k] || 0);
          return r;
        }
        function batQuaiStats(team) {
          const pct = batQuaiPct(), lv = batQuaiLevels(), add = { Menh: 0, Ngoai: 0, ThanPhap: 0, Noi: 0 };
          db.user.DoiHinh.ListHoTro.forEach((hid, i) => {
            const h = hid > 0 && db.user.HeroList.find((x) => x.HID === hid);
            if (!h) return;
            const k = BQ_STAT[i % 4];
            add[k] += chiSoHoTro(h, lv[i])[k] * pct[i] / 100;
          });
          for (const u of team) for (const k of BQ_STAT) u[k] += add[k];
          if (Object.values(add).some((v) => v)) log("== bat quai", JSON.stringify(Object.fromEntries(Object.entries(add).map(([k, v]) => [k, Math.round(v)]))));
        }
        function datOHoTro(ws, d, list, M) {
          d = d || {};
          log("==", M.slice(6), JSON.stringify(d));
          const dh = db.user.DoiHinh, L = dh[list], slot = +d.Slot || 0, hid = +d.HeroID || 0;
          if (slot < 0 || slot >= L.length) return tbErr(ws, M, "O khong hop le");
          if (L[slot] === -1) return tbErr(ws, M, "O dang khoa");
          if (hid > 0) {
            if (!db.user.HeroList.some((h) => h.HID === hid)) return tbErr(ws, M, "Khong co de tu");
            if (dh.ListRaTran.includes(hid)) return tbErr(ws, M, "De tu dang ra tran");
            const other = list === "ListHoTro" ? "ListThienCang" : "ListHoTro";
            if (dh[other].includes(hid)) return tbErr(ws, M, "De tu dang o tran khac");
            const old = L.indexOf(hid);
            if (old >= 0) L[old] = L[slot] > 0 ? L[slot] : 0;
          }
          L[slot] = hid > 0 ? hid : 0;
          db.save();
          send(ws, M, { ErrorCode: 0, ErrorMessage: null, UpdateInfo: { ErrorCode: 0, DoiHinh: dh, HeroList: db.user.HeroList } });
        }
        function moOHoTro(ws, d, list, M) {
          d = d || {};
          log("==", M.slice(6), JSON.stringify(d));
          const dh = db.user.DoiHinh, L = dh[list], slot = +d.Slot || 0;
          if (L[slot] !== -1) return tbErr(ws, M, "O da mo");
          if (!truVP("VatPhamTieuThuList", "VP_BAT_QUAI_TRAN_DO", 1)) return tbErr(ws, M, "Khong co Bat Quai Tran Do");
          L[slot] = 0;
          db.save();
          send(ws, M, { ErrorCode: 0, ErrorMessage: null, UpdateInfo: { ErrorCode: 0, DoiHinh: dh, VatPhamTieuThuList: db.user.VatPhamTieuThuList } });
        }
        function duyenPhan(team, extra = []) {
          const names = /* @__PURE__ */ new Set([...team.map((u) => u.Name), ...extra]);
          for (const u of team) {
            u.DuyenPs = {};
            u.DuyenOn = [];
            const worn = new Set(Object.values(TB_SLOT).map((k) => (db.user.TrangBiList.find((t) => t.ID === u[k]) || {}).Name).filter(Boolean));
            for (const [di, dp] of (cfgNV(u.Name).DuyenPhan || []).entries()) {
              if (di === 5 && u.BeQuan !== 1) continue;
              const ok = dp.LoaiDuyenPhanStr === "CungDoi" ? dp.DoiTuong.every((n) => names.has(n)) : dp.LoaiDuyenPhanStr === "TrangBiDo" ? dp.DoiTuong.some((n) => worn.has(n)) : false;
              if (!ok) continue;
              u.DuyenOn.push(dp.TenHienThi);
              const k = { Menh: "Menh", Ngoai: "Ngoai", ThanPhap: "ThanPhap", ThanPHap: "ThanPhap", Khi: "Noi" }[dp.ChiSoDuyenStr];
              if (k) u[k] = Math.round(u[k] * (1 + dp.HeSo / 100));
              const p = { Ne: "ne", Bao: "crit", DoDon: "block" }[dp.ChiSoDuyenStr];
              if (p) u.DuyenPs[p] = (u.DuyenPs[p] || 0) + dp.HeSo;
            }
          }
          const on = team.filter((u) => u.DuyenOn.length).map((u) => u.Name.slice(3) + ":" + u.DuyenOn.join("+"));
          if (on.length) log("== duyen phan", on.join(" | "));
        }
        let HS_NC = null;
        const GIA_NC_KEY = { VK: "VuKhiGiaNangCapLevel1", AG: "AoGiapGiaNangCapLevel1", TS: "TrangSucGiaNangCapLevel1", MU: "MuGiaNangCapLevel1" };
        function giaCuongHoa(tb) {
          if (!HS_NC) {
            try {
              HS_NC = JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_tb_hesonangcap.json"), "utf8"));
            } catch {
              HS_NC = [];
            }
          }
          const c = cfgTB()[tb.Name], lv = tb.Level | 0;
          if (!c || lv <= 0 || lv > HS_NC.length) return -1;
          const base = (cfgOT()[GIA_NC_KEY[tbLoai(tb)]] || [300, 600, 1200])[(c.Hang || 1) - 1];
          if (base == null) return -1;
          return Math.trunc(Math.fround(base * Math.fround(HS_NC[lv - 1])));
        }
        const TB_SLOT = { VK: "VuKhiID", MU: "MuID", AG: "AoGiapID", TS: "TrangSucID" };
        const TAN_HON_TRUNG = 10, TH_W = 7, TH_D = 6;
        function tanHonCan(name) {
          return { 1: 5, 2: 15, 3: 30 }[cfgNV(name).Hang] || 30;
        }
        function randomDeTu(loai) {
          const W = [{ 1: 85, 2: 14, 3: 1 }, { 1: 40, 2: 50, 3: 10 }, { 1: 0, 2: 60, 3: 40 }][loai];
          if (!CFG_NV) cfgNV("");
          const pool = Object.entries(CFG_NV).filter(([k, v]) => k.startsWith("NV_") && v.HeSoRandom > 0);
          let r = Math.random() * 100, hang = 3;
          for (const h of [1, 2, 3]) {
            if (r < W[h]) {
              hang = h;
              break;
            }
            r -= W[h];
          }
          const list = pool.filter(([, v]) => v.Hang === hang);
          let x = Math.random() * list.reduce((s, [, v]) => s + v.HeSoRandom, 0);
          for (const [k, v] of list) {
            x -= v.HeSoRandom;
            if (x <= 0) return k;
          }
          return list[list.length - 1][0];
        }
        function themTanHon(name, n) {
          const L = db.user.HonNhanVatList;
          let h = L.find((x) => x.Name === name);
          if (!h) {
            h = { GID: 1, ID: 1 + Math.max(0, ...L.map((x) => x.ID)), Name: name, Quantity: 0 };
            L.push(h);
          }
          h.Quantity += n;
        }
        const jcfg = (f) => {
          try {
            return JSON.parse(fs.readFileSync(path.join("S:/", "data", f), "utf8"));
          } catch {
            return {};
          }
        };
        let CFG_CH = null, CFG_HK = null;
        const cfgCH = () => CFG_CH || (CFG_CH = jcfg("cfg_chienhon.json"));
        const cfgHK = () => CFG_HK || (CFG_HK = jcfg("cfg_huyenkhi.json"));
        let CFG_EHK = null;
        const cfgEHK = () => CFG_EHK || (CFG_EHK = jcfg("cfg_effhuyenkhi.json"));
        const EHK_TR = { EHK_KIM: "hkKim", EHK_MOC: "hkMoc", EHK_THUY: "hkThuy", EHK_HOA: "hkHoa" };
        const CH_K = ["Menh", "Ngoai", "ThanPhap", "Noi"], CH_BD = ["MenhBoiDuong", "NgoaiBoiDuong", "ThanBoiDuong", "KhiBoiDuong"];
        const CH_TT = { Menh: "MenhTT", Ngoai: "NgoaiTT", ThanPhap: "ThanPhapTT", Noi: "NoiTT" };
        const HK_K = { menh: "Menh", ngoai: "Ngoai", than: "ThanPhap", noi_goc: "Noi" };
        const HK_TEN = ["HK_KIM", "HK_MOC", "HK_THUY", "HK_HOA", "HK_THO"];
        const EXP_TAN_HON = { 1: 1e4, 2: 1e4, 3: 1e4 };
        function chTinh(ch) {
          const c = cfgCH()[ch.Name] || {}, lv = ch.Level || 1, E = cfgOT().ChienHonExpLevelCfg || [];
          CH_K.forEach((k, i) => {
            ch[k] = Math.round((c[k] || 0) + (c[CH_TT[k]] || 0) * (lv - 1)) + (ch[CH_BD[i]] || 0);
          });
          ch.MaxExp = E[lv - 1] || 0;
          if (lv >= E.length) ch.Exp = Math.min(ch.Exp || 0, ch.MaxExp);
          return ch;
        }
        function chExp(ch, n) {
          const E = cfgOT().ChienHonExpLevelCfg || [];
          ch.Exp = (ch.Exp || 0) + n;
          while (ch.Level < E.length && ch.Exp >= E[ch.Level - 1]) {
            ch.Exp -= E[ch.Level - 1];
            ch.Level += 1;
          }
          return chTinh(ch);
        }
        const upCH = (extra = {}) => ({
          ErrorCode: 0,
          Gamer: db.user.Gamer,
          ChienHonList: db.user.ChienHonList,
          HuyenKhiList: db.user.HuyenKhiList,
          HonNhanVatList: db.user.HonNhanVatList,
          VatPhamTieuThuList: db.user.VatPhamTieuThuList,
          ...extra
        });
        function chienHonStats(u) {
          const ch = db.user.ChienHonList.find((c2) => c2.HID === u.HID);
          if (!ch) return;
          const c = cfgCH()[ch.Name] || {}, k = CH_K[ch.LoaiBuff || 0];
          const dp = (cfgOT().ChienHonDotPhaChiSoCfg || [])[ch.DotPha || 0] || 0;
          if (k) {
            let v = Math.trunc(ch[k] + ch[k] * dp / 100);
            for (const id of [ch.HuyenKhi1ID, ch.HuyenKhi2ID]) {
              const hk = id && db.user.HuyenKhiList.find((x) => x.ID === id), hc = hk && cfgHK()[hk.Name];
              if (!hc) continue;
              if (HK_K[hc.LoaiBuff1] === k) v += Math.trunc((hc.ChiSo1ByLevels[hk.Level - 1] || 0) * ch[k] / 100);
              if (HK_K[hc.LoaiBuff2] === k) v += Math.trunc((hc.ChiSo2ByLevels[hk.Level - 1] || 0) * ch[k] / 100);
            }
            u[k] += v;
            u.ChienHonCong = { [k]: v };
          }
          u.TbPs = u.TbPs || {};
          for (const [p, f] of [["ne", "Ne"], ["crit", "Bao"], ["block", "Do"]]) if (c[f]) u.TbPs[p] = (u.TbPs[p] || 0) + c[f];
          u.TbTr = u.TbTr || {};
          for (const id of [ch.HuyenKhi1ID, ch.HuyenKhi2ID]) {
            const hk = id && db.user.HuyenKhiList.find((x) => x.ID === id), e = hk && cfgEHK()[hk.EffName];
            if (!e) continue;
            const v = (e.HeSoByLevels || [])[hk.Level - 1] || 0;
            if (hk.EffName === "EHK_THO") u.TbPs.ne = (u.TbPs.ne || 0) + v;
            else if (EHK_TR[hk.EffName] && (!u.TbTr[EHK_TR[hk.EffName]] || u.TbTr[EHK_TR[hk.EffName]][0] < v)) u.TbTr[EHK_TR[hk.EffName]] = [v];
          }
        }
        const NK_KEYS = ["NK_THIEN_TUONG", "NK_THAT_SAT", "NK_THAM_LANG", "NK_THIEN_CO", "NK_VU_KHUC", "NK_PHA_QUAN"];
        const nkCfg = (code) => (cfgOT().NguyenKhiConfig || {})[code] || {};
        const nkMax = (code) => /mon ph|môn ph/i.test(nkCfg(code).MaxLevelDesc || "") ? (db.user.Gamer.Level || 1) * 5 : 100;
        const nkTinh = (nk) => {
          nk.ExpRequired = nk.Level >= nkMax(nk.Codename) ? 0 : 20 * nk.Level;
          return nk;
        };
        const nkChiSo = (nk) => {
          const c = nkCfg(nk.Codename);
          return (c.baseStat || 0) + (c.growStat || 0) * ((nk.Level || 1) - 1);
        };
        function nguyenKhiStats(u) {
          let menh = false;
          u.TbPs = u.TbPs || {};
          for (let i = 1; i <= 6; i++) {
            const nk = u["NguyenKhi" + i + "ID"] && db.user.NguyenKhiList.find((x) => x.ID === u["NguyenKhi" + i + "ID"]);
            if (!nk) continue;
            const v = nkChiSo(nk), loai = nkCfg(nk.Codename).Loai;
            if (loai === 0) {
              if (!menh) {
                menh = true;
                u.Menh += (u.ChiSoGoc ? u.ChiSoGoc.Menh : u.Menh) * v / 100;
              }
            } else if (loai === 1) u.Ngoai += v;
            else if (loai === 2) u.ThanPhap += v;
            else if (loai === 3) u.Noi += v;
            else if (loai === 4) u.TbPs.khangChuong = (u.TbPs.khangChuong || 0) + v;
            else if (loai === 5) u.TbPs.khangBao = (u.TbPs.khangBao || 0) + v;
          }
        }
        const TML_LOAI = { 1: "CHIEU_THUC", 2: "BO_PHAP", 3: "NOI_CONG" };
        function tmlRandom(slot, khac) {
          const pool = Object.entries(cfgVC()).filter(([k, v]) => v.HeSoThienMa > 0 && v.LoaiSach === TML_LOAI[slot] && k !== khac);
          const w = ([, v]) => v.HeSoThienMa;
          let x = Math.random() * pool.reduce((a, e) => a + w(e), 0);
          for (const e of pool) {
            x -= w(e);
            if (x <= 0) return e[0];
          }
          return pool.length ? pool[pool.length - 1][0] : "";
        }
        function tmlTinh(t) {
          for (const i of [1, 2, 3]) {
            const c = cfgVC()[t["Slot" + i]];
            const L = t["TichLuy" + i] || 0, ck = c && c.CongKichStr;
            t["Value" + i] = !c ? 0 : ck === "DA_THE" ? 5 + 0.15 * L : ck === "PHU_TRO" ? 0 : Math.round((10 + 0.3 * L) * 100) / 100;
          }
          return t;
        }
        const tmlBase = (code) => (code || "").replace(/_(SS|S|A|B)$/, "");
        function thienMaStats(u) {
          let pct = 0;
          const vc = (id) => (db.user.VoCongList.find((v) => v.ID === id) || {}).Name || "";
          for (const id of [u.ThienMaLenhID1, u.ThienMaLenhID2]) {
            const t = id && db.user.ListThienMaLenh.find((x) => x.ID === id);
            if (!t) continue;
            pct += t.Value1 || 0;
            if (t.Slot2 && vc(u.VoCong3ID).includes(tmlBase(t.Slot2))) pct += t.Value2 || 0;
            if (t.Slot3 && vc(u.VoCong4ID).includes(tmlBase(t.Slot3))) pct += t.Value3 || 0;
          }
          if (pct) {
            u.TbPs = u.TbPs || {};
            u.TbPs.tmlVC = (u.TbPs.tmlVC || 0) + pct;
          }
        }
        const upTML = (t) => ({
          ErrorCode: 0,
          ErrorMessage: null,
          ThienMaLenh: t || null,
          UpdateInfo: { ErrorCode: 0, Gamer: db.user.Gamer, ListThienMaLenh: db.user.ListThienMaLenh, HeroList: db.user.HeroList, VatPhamTieuThuList: db.user.VatPhamTieuThuList }
        });
        const upNK = () => ({ ErrorCode: 0, Gamer: db.user.Gamer, NguyenKhiList: db.user.NguyenKhiList, HeroList: db.user.HeroList, VatPhamTieuThuList: db.user.VatPhamTieuThuList });
        function themDeTu(name) {
          const L = db.user.HeroList;
          const h = newHero(1 + Math.max(0, ...L.map((x) => x.HID)), name);
          if (GM && GM.HeroLevel) h.Level = GM.HeroLevel;
          L.push(chiSo(h));
          const RT = chuanRaTran(db.user), j = RT.indexOf(0);
          if (j >= 0) RT[j] = h.HID;
          return h;
        }
        function congExp(n) {
          const g = db.user.Gamer;
          g.Exp += n;
          while (g.Level < EXP_MP.length && g.Exp >= g.ExpMax) {
            g.Exp -= g.ExpMax;
            g.Level += 1;
            g.ExpMax = EXP_MP[g.Level - 1];
            g.Vang += Math.max(g.Level, 20);
            g.Bac += 10 * g.Level ** 3 + 5e3;
          }
          for (const x of db.user.HeroList) {
            x.Exp = (x.Exp || 0) + n;
            while (x.Level < nvMaxLv() && x.Exp >= x.MaxExp) {
              x.Exp -= x.MaxExp;
              x.Level += 1;
              chiSo(x);
            }
            if (x.Level >= nvMaxLv()) x.Exp = Math.min(x.Exp, x.MaxExp);
          }
        }
        function themVatPham(code, level = 1) {
          const u = db.user;
          if (code.startsWith("VC_")) {
            const id2 = 1 + Math.max(0, ...u.VoCongList.map((x) => x.ID));
            u.VoCongList.push({ ID: id2, Type: vcType(code), Level: level, GID: 1, Name: code, HID: 0, ThamNgoExp: 0, ThienThu: 0 });
            return id2;
          }
          const id = 1 + Math.max(0, ...u.TrangBiList.map((x) => x.ID));
          u.TrangBiList.push(tbFill({ ID: id, GID: 1, HID: 0, Name: code, Level: level }));
          return id;
        }
        let CFG_CS = null;
        const cfgCS = () => CFG_CS || (CFG_CS = (() => {
          try {
            return JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_costume.json"), "utf8"));
          } catch {
            return {};
          }
        })());
        const CS_NGOC = { 1: "HongNgoc", 2: "LamNgoc", 3: "HoangNgoc", 4: "TuNgoc" };
        const CS_NGOC_VP = { 1: "VP_NGOC_DO", 2: "VP_NGOC_XANH", 3: "VP_NGOC_VANG", 4: "VP_NGOC_TIM" };
        const loaiNgocCS = (v) => typeof v === "string" ? NGOC[v] || 0 : v | 0;
        function costumeStats(u) {
          const cs = u.CostumeID > 0 && (db.user.CostumeList || []).find((c2) => c2.ID === u.CostumeID), c = cs && cfgCS()[cs.CodeName];
          if (!c) return;
          const st = c["Stats_" + (cs.TinhLuyen | 0)] || c.Stats_0 || {}, bs = cfgOT().NgocBuffChiSo || [];
          const ngoc = [1, 2, 3, 4].reduce((a, l) => a + (bs[cs[CS_NGOC[l]] | 0] || 0), 0);
          [["Menh", "EffMenh"], ["Ngoai", "EffNgoai"], ["ThanPhap", "EffThan"], ["Noi", "EffKhi"]].forEach(([k, e]) => {
            u[k] += Math.round((u[k] || 0) * ((st[e] || 0) + ngoc) / 100);
          });
          u.TbPs = u.TbPs || {};
          if (st.Ne) u.TbPs.ne = (u.TbPs.ne || 0) + st.Ne;
          if (st.Bao) u.TbPs.crit = (u.TbPs.crit || 0) + st.Bao;
          u.Costume = cs.CodeName;
        }
        const csResp = (extra) => ({ ErrorCode: 0, ErrorMessage: null, CostumeList: db.user.CostumeList, HeroList: db.user.HeroList, TrangBiList: db.user.TrangBiList, VatPhamTieuThuList: db.user.VatPhamTieuThuList, Gamer: db.user.Gamer, ...extra });
        function csTieuPhoi(id, ten) {
          const L = db.user.TrangBiList, tb = L.find((t) => t.ID === id && t.Name === ten);
          if (!tb) return false;
          for (const h of db.user.HeroList) for (const k of ["VuKhiID", "MuID", "AoGiapID", "TrangSucID"]) if (h[k] === tb.ID) h[k] = 0;
          L.splice(L.indexOf(tb), 1);
          return true;
        }
        function tangCS(lan) {
          lan = lan | 0;
          if (lan < 1) return 0;
          const L = (cfgOT().ChuyenSinhConfig || {}).TangChiSoTheoLan;
          if (L && L.length) return +L[Math.min(lan, L.length) - 1] || 0;
          return lan === 1 ? 0 : lan === 2 ? 20 : 30;
        }
        function aiChuaQua() {
          const G = cfgGH();
          for (let i = 0; i < G.length; i++) {
            const rec = db.user.GiangHo.find((x) => x.GiangHoIdx === i);
            for (let j = 0; j < (G[i].NhiemVuList || []).length; j++) {
              const n = rec && rec.NhiemVu[j];
              if (!(n && n.S > 0)) return { i, j };
            }
          }
          return null;
        }
        function autoGiangHo(ws, H, d) {
          const ai = aiChuaQua();
          const A = { SoTran: 0, SoThang: 0, TheLuc: 0, Bac: 0, ExpMP: 0, ExpDeTu: 0, LyDoDung: null, TomTat: "", ConTiep: false, DaQua: [], VatPhamTen: [], VatPhamSL: [] };
          if (!ai) {
            A.LyDoDung = "Đã qua hết các ải";
            return send(ws, "NotifyDanhGiangHo", { ErrorCode: 0, ErrorMessage: null, Battle: null, GiangHoIdx: 0, NhiemVuIdx: 0, ExpMP: 0, ExpDeTu: 0, BacReward: 0, UpdateUserInfo: upAll(), PhanThuong: null, GiangHoTinhAnh: false, Auto: A });
          }
          const kq = {};
          const rq = { GiangHoIdx: ai.i, NhiemVuIdx: ai.j, GiangHoTinhAnh: false, __kq: kq, __auto: A };
          let gui = null;
          H.RequestDanhGiangHo({ __chan: (m, x) => {
            gui = x;
          } }, rq);
          A.SoTran = 1;
          A.SoThang = kq.win ? 1 : 0;
          if (kq.win) {
            A.Bac = kq.nv.BacThuong || 0;
            A.ExpMP = A.ExpDeTu = kq.nv.ExpThuong || 0;
            A.DaQua.push(kq.gh.TenHienThi + " - " + kq.nv.TenHienThi);
            for (const x of kq.drops || []) {
              A.VatPhamTen.push((cfgVP()[x.Name] || cfgTB()[x.Name] || cfgVC()[x.Name] || {}).TenHienThi || x.Name);
              A.VatPhamSL.push(x.Count || 1);
            }
          }
          A.ConTiep = !!kq.win && !!aiChuaQua();
          if (!kq.win) A.LyDoDung = "Thua ở " + (kq.nv ? kq.nv.TenHienThi : "ải");
          else if (!A.ConTiep) A.LyDoDung = "Đã qua hết các ải";
          A.TomTat = (kq.win ? "Thắng " : "Thua ") + (kq.nv ? kq.nv.TenHienThi : "");
          if (gui) send(ws, "NotifyDanhGiangHo", { ...gui, Auto: A });
        }
        function nguaDangCuoi() {
          const id = db.user.Gamer.curThuCuoi;
          if (!(id > 0)) return null;
          const t = ((db.user.ThuCuoi || {}).ThuCuoiList || []).find((x) => x.ID === id && new Date(x.ExpiredTime) > /* @__PURE__ */ new Date());
          return t ? (cfgOT().ThuCuoiConfig || {})[t.CodeName] || null : null;
        }
        function doiMinh() {
          const me = db.user.DoiHinh.ListRaTran.map((hid) => db.user.HeroList.find((x) => x.HID === hid)).filter(Boolean).map((x, i) => ({
            ...cfgNV(x.Name),
            ...x,
            Costume: x.Name,
            VK: (db.user.TrangBiList.find((t) => t.ID === x.VuKhiID) || {}).Name || cfgNV(x.Name).VuKhiMacDinh,
            VKLap: db.user.TrangBiList.some((t) => t.ID === x.VuKhiID),
            // VKLap: toc danh goc theo vu khi chi khi that su lap // client nap hoat anh theo vu khi PosX: Math.floor(i / 3), PosY: 1 + (i % 3),
            // tran hinh: DHPosX ~[-1,1] ngang (dao chieu), DHPosY ~[0,1] tu tren xuong (tren = hang dau)
            ...x.DHPosY ? { BX: -x.DHPosX * TH_W, BZ: 2.5 + x.DHPosY * TH_D } : {}
          }));
          for (const u of me) for (const k of ["Menh", "Ngoai", "ThanPhap", "Noi"]) u[k] += Math.round((u[k] || 0) * 0.1 * (u.CapDotPha || 0));
          {
            const ng = nguaDangCuoi();
            if (ng) for (const u of me) {
              const goc = db.user.HeroList.find((x) => x.HID === u.HID) || u;
              u.Menh += (ng.MenhBuff || 0) + (goc.Menh || 0) * (ng.MenhBuffRate || 0) / 100;
              u.Ngoai += (ng.NgoaiBuff || 0) + (goc.Ngoai || 0) * (ng.NgoaiBuffRate || 0) / 100;
              u.ThanPhap += (ng.ThanBuff || 0) + (goc.ThanPhap || 0) * (ng.ThanBuffRate || 0) / 100;
              u.Noi += (ng.KhiBuff || 0) + (goc.Noi || 0) * (ng.KhiBuffRate || 0) / 100;
              for (const k of ["Menh", "Ngoai", "ThanPhap", "Noi"]) u[k] = Math.round(u[k]);
            }
          }
          for (const u of me) {
            const p = tangCS(u.ChuyenSinh);
            if (p) for (const k of ["Menh", "Ngoai", "ThanPhap", "Noi"]) u[k] = Math.round((u[k] || 0) * (1 + p / 100));
          }
          {
            const lm = db.user.LienMinh;
            if (lm) {
              let v = [];
              try {
                v = JSON.parse(cfgCTLM().ThienHaLau.Value[lm.ThienHaLauLevel | 0] || "[]");
              } catch {
              }
              for (const u of me) ["Menh", "Ngoai", "ThanPhap", "Noi"].forEach((k, i) => {
                u[k] += Math.round((u[k] || 0) * (v[i] || 0) / 100);
              });
            }
          }
          for (const u of me) {
            trangBiStats(u);
            chienHonStats(u);
            nguyenKhiStats(u);
            costumeStats(u);
          }
          thanThuStats(me);
          for (const u of me) if (u.ChienHonCong) log("== chien hon", u.Name, JSON.stringify(u.ChienHonCong), "Noi", Math.round(u.Noi), "ne/crit/block", JSON.stringify(u.TbPs));
          batQuaiStats(me);
          duyenPhan(me, [...db.user.DoiHinh.ListHoTro, ...db.user.DoiHinh.ListThienCang].filter((h) => h > 0).map((h) => (db.user.HeroList.find((x) => x.HID === h) || {}).Name).filter(Boolean));
          {
            const ng = nguaDangCuoi();
            if (ng) for (const u of me) {
              u.DuyenPs = u.DuyenPs || {};
              for (const [f, p] of [["NeBuff", "ne"], ["DoDonBuff", "block"], ["BaoBuff", "crit"]]) if (ng[f]) u.DuyenPs[p] = (u.DuyenPs[p] || 0) + ng[f];
            }
          }
          log("== chi so ra tran", me.map((u) => u.Name.slice(3) + ":" + ["Menh", "Ngoai", "ThanPhap", "Noi"].map((k) => Math.round(u[k])).join("/")).join(" "));
          for (const u of me) {
            const vcs = [u.VoCong2ID, u.VoCong3ID, u.VoCong4ID].map((id) => db.user.VoCongList.find((v) => v.ID === id)).filter(Boolean);
            const ct = vcs.find((v) => (cfgVC()[v.Name] || {}).LoaiSach === "CHIEU_THUC");
            u.Skill = ct ? ct.Name : cfgNV(u.Name).VoCongMacDinhStr;
            u.SkillLevel = ct ? ct.Level : u.VoCong1Level || 1;
            u.SkillGoc = cfgNV(u.Name).VoCongMacDinhStr;
            u.SkillGocLevel = u.VoCong1Level || 1;
            u.Passives = vcs.filter((v) => ["NOI_CONG", "BO_PHAP"].includes((cfgVC()[v.Name] || {}).LoaiSach)).map((v) => ({ code: v.Name, level: v.Level }));
            u.VCList = vcs.map((v) => v.Name);
            u.VCSettings = (db.user.ListVCSetting || []).filter((v) => v.HID === u.HID);
            thienMaStats(u);
          }
          return me;
        }
        function vcDich(e) {
          const V = (e.VoCongList || []).map((v) => ({ code: v.CodeNameStr, level: v.Level || 1 })).filter((v) => cfgVC()[v.code]), loai = (v) => cfgVC()[v.code].LoaiSach;
          const ct = V.find((v) => loai(v) === "CHIEU_THUC");
          return {
            Skill: ct && ct.code,
            SkillLevel: ct && ct.level,
            SkillGoc: cfgNV(e.NhanVatCode).VoCongMacDinhStr,
            SkillGocLevel: e.LevelVoCongMacDinh || 1,
            Passives: V.filter((v) => loai(v) !== "CHIEU_THUC"),
            VCList: V.map((v) => v.code)
          };
        }
        function doiDich(list, mul = 1) {
          const foes = (list || []).map((e, i) => ({
            ...cfgNV(e.NhanVatCode),
            HID: 101 + i,
            Name: e.NhanVatCode,
            Costume: e.NhanVatCode,
            Menh: e.Menh * mul,
            Ngoai: e.Ngoai * mul,
            ThanPhap: e.ThanPhap * mul,
            Noi: e.Noi * mul,
            PosX: e.PosX,
            PosY: e.PosY,
            VK: ((e.TrangBiList || [])[0] || {}).CodeName,
            AI: e.AI,
            ...vcDich(e)
          }));
          if (GM && GM.FoeMul > 1) for (const f of foes) f.Menh *= GM.FoeMul;
          return foes;
        }
        function loaiPT(code) {
          const pre = code.split("_")[0];
          if (code === "BAC") return 0;
          if (code === "VANG" || code === "KNB") return 1;
          if (pre === "VP") return 4;
          if (pre === "MVC") return 11;
          if (pre[0] === "M" && cfgTB()[code.slice(1)]) return 12;
          if (pre === "TH" || pre === "NV") return 5;
          if (pre === "VC") return 3;
          if (pre === "PET") return 16;
          return 2;
        }
        function phatThuong(code, n = 1, level = 1) {
          const pre = code.split("_")[0];
          let loai, id = 0, name = code;
          if (code === "BAC") {
            db.user.Gamer.Bac += n;
            loai = 0;
          } else if (code === "VANG" || code === "KNB") {
            db.user.Gamer.Vang += n;
            loai = 1;
          } else if (pre === "VP") {
            loai = 4;
            id = themVP("VatPhamTieuThuList", code, n).ID;
          } else if (pre === "MVC") {
            loai = 11;
            id = themVP("ManhVoCongList", code, n).ID;
          } else if (pre[0] === "M" && cfgTB()[code.slice(1)]) {
            loai = 12;
            id = themVP("ManhTrangBiList", code, n).ID;
          } else if (pre === "TH") {
            loai = 5;
            name = "NV_" + code.slice(3);
            themTanHon(name, n);
          } else if (pre === "NV") {
            loai = 5;
            themTanHon(code, n);
          } else if (pre === "VC" || cfgTB()[code]) {
            loai = pre === "VC" ? 3 : 2;
            for (let k = 0; k < n; k++) id = themVatPham(code, level);
          } else return null;
          return { Name: name, Count: n, Level: level, Loai: loai, ID: id, Hero: false, TyLe: 0 };
        }
        const upAll = () => ({
          ErrorCode: 0,
          Gamer: db.user.Gamer,
          HeroList: db.user.HeroList,
          TrangBiList: db.user.TrangBiList,
          VoCongList: db.user.VoCongList,
          ManhTrangBiList: db.user.ManhTrangBiList,
          ManhVoCongList: db.user.ManhVoCongList,
          HonNhanVatList: db.user.HonNhanVatList,
          VatPhamTieuThuList: db.user.VatPhamTieuThuList
        });
        const rInt = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
        function chonTrongSo(list, w) {
          const t = list.reduce((a, x) => a + w(x), 0);
          let r = Math.random() * t;
          for (const x of list) {
            r -= w(x);
            if (r <= 0) return x;
          }
          return list[list.length - 1];
        }
        const vcNgauNhien = () => chonTrongSo(Object.entries(cfgVC()), ([, c]) => c.HeSoRandom || 1)[0];
        let MVC_DS = null;
        const mvcNgauNhien = () => {
          if (!MVC_DS) {
            try {
              MVC_DS = JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_mvc.json"), "utf8"));
            } catch {
              MVC_DS = [];
            }
          }
          return MVC_DS.length ? MVC_DS[Math.floor(Math.random() * MVC_DS.length)] : "M" + vcNgauNhien();
        };
        const tbNgauNhien = (pre) => chonTrongSo(Object.entries(cfgTB()).filter(([k]) => !pre || k.startsWith(pre)), ([, c]) => c.HeSoRandom || 1)[0];
        const VP_LINH_DAN_EXP = 5e4, VP_TIEN_DAN_EXP = 5e4;
        const HOP_ROI = {
          VP_HOP_SAT: [[60, () => ["BAC", rInt(20, 100) * 1e3]], [40, () => ["VP_LINH_DAN_1", rInt(1, 3)]]],
          VP_HOP_BAC: [[35, () => ["BAC", rInt(100, 500) * 1e3]], [30, () => [mvcNgauNhien(), rInt(3, 8)]], [20, () => ["VP_LINH_DAN_2", rInt(1, 2)]], [15, () => [vcNgauNhien(), 1]]],
          VP_HOP_VANG: [[30, () => [vcNgauNhien(), 1]], [30, () => [mvcNgauNhien(), rInt(10, 20)]], [15, () => ["VANG", rInt(20, 80)]], [15, () => ["VP_BOI_DUONG_DAN", rInt(1, 3)]], [10, () => [tbNgauNhien("AG_"), 1]]]
        };
        HOP_ROI.VP_HOP_PHUC_VU_LAN = HOP_ROI.VP_HOP_VANG;
        function phatTuCfg(it) {
          if (it.Loai === 0) return phatThuong("BAC", it.Count);
          if (it.Loai === 1) return phatThuong("VANG", it.Count);
          if (it.Loai === 15 || /^NGUA_/.test(it.Name)) {
            const L = (db.user.ThuCuoi || (db.user.ThuCuoi = { ThuCuoiList: [] })).ThuCuoiList, han = Date.now() + it.Count * 864e5;
            let x = L.find((t) => t.CodeName === it.Name);
            if (!x) {
              x = { ID: 1 + Math.max(0, ...L.map((t) => t.ID)), GID: 1, CodeName: it.Name, ExpiredTime: gioLocal(han), Duration: 0, isActive: false };
              L.push(x);
            } else x.ExpiredTime = gioLocal(Math.max(han, Date.parse(x.ExpiredTime + "Z") + it.Count * 864e5));
            return { Name: it.Name, Count: it.Count, Level: 1, Loai: 15, ID: x.ID, Hero: false, TyLe: 0 };
          }
          if (it.Loai === 16 || /^PET_/.test(it.Name)) {
            let p = null;
            for (let k = 0; k < Math.max(1, Math.min(10, it.Count | 0)); k++) p = petMoi(it.Name, it.Level | 0, true);
            return { ...petPT(p), Count: Math.max(1, Math.min(10, it.Count | 0)) };
          }
          return phatThuong(it.Name, it.Count, it.Level || 1);
        }
        const ptResp = (list) => ({ ErrorCode: 0, ErrorMessage: null, PhanThuongList: list.filter(Boolean), UpdateUserInfo: { ...upAll(), ThuCuoi: db.user.ThuCuoi, ListThanThu: db.user.ListThanThu, ServerInfo: db.user.ServerInfo } });
        const TV_KY = 6 * 36e5;
        function tvRec() {
          const ky = Math.floor(Date.now() / TV_KY), u = db.user;
          if (!u.TVsv || u.TVsv.ky !== ky) {
            const vp = Object.entries(cfgVP()).filter(([, c]) => c.GiaVang > 0), ds = [];
            while (ds.length < 12) {
              const r = Math.random();
              if (r < 0.3) {
                const [k, c] = vp[Math.floor(Math.random() * vp.length)], n = rInt(1, 5);
                ds.push({ code: k, n, gia: Math.max(1, Math.round(c.GiaVang * n * 0.7)) });
              } else if (r < 0.55) {
                const n = rInt(5, 15);
                ds.push({ code: mvcNgauNhien(), n, gia: n * 8 });
              } else if (r < 0.7) ds.push({ code: vcNgauNhien(), n: 1, gia: 150 });
              else if (r < 0.8) ds.push({ code: tbNgauNhien(), n: 1, gia: 300 });
              else if (r < 0.9) {
                const n = rInt(5, 20);
                ds.push({ code: "BAC", n: n * 1e5, gia: n * 2 });
              } else {
                const n = rInt(10, 50);
                ds.push({ code: "VP_BOI_DUONG_DAN", n, gia: n * 2 });
              }
            }
            u.TVsv = { ky, ds };
          }
          return u.TVsv;
        }
        function tvResp(tv) {
          const het = (tv.ky + 1) * TV_KY;
          return {
            ErrorCode: 0,
            ErrorMessage: null,
            ID: tv.ky,
            ThoiGianReset: gioLocal(het),
            strThoiGianReset: "",
            ListItem: tv.ds.map((x) => ({ pt: { Name: x.code === "BAC" ? "" : x.code, Count: x.n, Level: 1, ID: 0, Loai: x.code === "BAC" ? 0 : ptLoai(x.code) }, isBuy: !!x.mua, GiaBan: x.gia }))
          };
        }
        function ptLoai(code) {
          const pre = code.split("_")[0];
          return pre === "VP" ? 4 : pre === "MVC" ? 11 : pre === "VC" ? 3 : pre === "NV" ? 5 : pre[0] === "M" ? 12 : 2;
        }
        let CFG_GV = null;
        const cfgGV = () => CFG_GV || (CFG_GV = (() => {
          try {
            return JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_goivatpham.json"), "utf8"));
          } catch {
            return [];
          }
        })());
        const hdKey = (d) => {
          if (typeof d !== "string") return "";
          try {
            const v = JSON.parse(d);
            return typeof v === "string" ? v : d;
          } catch {
            return d;
          }
        };
        const daRa = (k) => !globalThis.PB || !globalThis.PB.mo || globalThis.PB.mo(k);
        const LOI_DOI = "Hãy xếp ít nhất một đệ tử ra trận";
        const doiTrong = () => !db.user.DoiHinh.ListRaTran.some((h) => h > 0 && db.user.HeroList.some((x) => x.HID === h));
        const lkKhoa = () => !daRa("luanKiem") ? "Luận Kiếm chưa mở" : db.user.Gamer.Level < 5 ? "Môn phái cần đạt cấp độ 5 để tham gia luận kiếm" : "";
        const hcKhoa = () => !daRa("hacMocNhai") ? "Hắc Mộc Nhai chưa mở" : db.user.Gamer.Level < 11 ? "Môn phái cần đạt cấp độ 11 để tham gia xông phá Hắc Mộc Nhai" : "";
        let CFG_DS = null;
        const cfgDS = () => CFG_DS || (CFG_DS = (() => {
          try {
            return JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_danhson.json"), "utf8"));
          } catch {
            return [];
          }
        })());
        function dsRec(idx) {
          let r = db.user.DanhSon.find((x) => x.DanhSonIdx === idx);
          if (!r) {
            r = { DanhSonIdx: idx, LuotChoi: 0, VuotAi: 0, LuotMoThuong: 0, FriendId: 0 };
            db.user.DanhSon.push(r);
          }
          return r;
        }
        const dsSo = () => Math.min(cfgDS().length, globalThis.PB && globalThis.PB.soAi ? globalThis.PB.soAi - 9 : Infinity);
        function dsKhoa(idx) {
          if (!daRa("camDia") || idx < 0 || idx >= dsSo()) return "Cấm địa này chưa mở";
          return (db.user.GiangHo || []).some((x) => x.GiangHoIdx === idx + 9 && x.HoanThanh > 0) ? "" : `Đi hành tẩu vượt qua giang hồ ${idx + 10} mới có thể tham gia cấm địa.`;
        }
        const dsCon = (cd, r) => [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((i) => cd["PhanThuong" + (i + 1)] && !(r.LuotMoThuong & 1 << i));
        const dsDaMo = (cd, r) => [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((i) => cd["PhanThuong" + (i + 1)]).length - dsCon(cd, r).length;
        const dsGiaMo = (n) => n < 3 ? 0 : cfgOT()["GiaMoThuongDanhSonLan" + Math.min(6, n - 2)] || 60;
        const HDN = { "HDHNGH;": "hanhTau", "HDHNHMN;": "hacMocNhai", "HDHNCD;": "camDia", "HDHNDV;": "duocVien", "HDHNTTD;": "thanThu", "HDHNQMD;": "quangMinhDinh", "HDHNDT;": "doanThien", "HDHNBC;": "batCoc", "HDHNTD;": "thachDau", "HDHNBD;": "boiDuong", "HDHNVC;": "thamNgo", "HDHNTB;": "trangBi" };
        const hdnMo = (k) => !!HDN[k] && daRa(HDN[k]);
        const HDN_LENH = { RequestDanhGiangHo: "HDHNGH;", RequestDanhNhanhGiangHo: "HDHNGH;", RequestDanhHuyetChien: "HDHNHMN;", RequestDanhDanhSon: "HDHNCD;", RequestVuotAiDanhSon: "HDHNCD;", RequestBatCoc: "HDHNBC;", RequestThachDau: "HDHNTD;", RequestStartBoiDuong: "HDHNBD;", RequestThamNgoVoCong: "HDHNVC;", RequestCuongHoaTrangBi: "HDHNTB;" };
        function danhSon(ws, d, lamLai) {
          d = d || {};
          log("== DanhSon", lamLai ? "vuot ai" : "danh", JSON.stringify(d));
          const M = lamLai ? "NotifyVuotAiDanhSon" : "NotifyDanhDanhSon", idx = d.DanhSonIdx | 0, cd = cfgDS()[idx], g = db.user.Gamer;
          {
            const loi = cd ? dsKhoa(idx) || (doiTrong() ? LOI_DOI : "") : "Cấm địa này chưa mở";
            if (loi) return tbErr(ws, M, loi);
          }
          const r = dsRec(idx);
          if (lamLai) {
            if (r.VuotAi < 3) return tbErr(ws, M, "Chưa phá xong cấm địa này, cứ đánh tiếp, không cần trả vàng");
            const gia = cfgOT().GiaResetDanhSon || 20;
            if (g.Vang < gia) return tbErr(ws, M, "Không đủ vàng");
            g.Vang -= gia;
            r.VuotAi = 0;
            r.LuotMoThuong = 0;
          }
          if (r.VuotAi >= 3) return tbErr(ws, M, "Hôm nay đã phá xong cấm địa này");
          const { simulate } = require_battle();
          const res = { ErrorCode: 0, ErrorMessage: null, DanhSonIdx: idx, Battle1: null, Battle2: null, Battle3: null, PhanThuong: null };
          for (let t = r.VuotAi + 1; t <= 3; t++) {
            const rr = simulate(doiMinh(), doiDich(cd["DoiHinh" + t], cd["HeSoSucManh" + t] || 1), { name1: g.DisplayName, name2: cd.TenHienThi, type: 2 });
            res["Battle" + t] = rr.replay;
            log("== DanhSon", cd.TenHienThi, "tang", t, "thang:", rr.win === 1, rr.duration, "s");
            if (rr.win !== 1) break;
            r.VuotAi = t;
            if (t === 3) r.Qua = 1;
          }
          r.LuotChoi += 1;
          db.save();
          send(ws, M, { ...res, UpdateUserInfo: { ErrorCode: 0, Gamer: g, DanhSon: db.user.DanhSon } });
        }
        function moThuongDanhSon(ws, d, het) {
          d = d || {};
          log("== MoThuongDanhSon", het ? "het" : "1", JSON.stringify(d));
          const M = het ? "NotifyMoHetDanhSon" : "NotifyMoThuongDanhSon", idx = d.DanhSonIdx | 0, cd = cfgDS()[idx], g = db.user.Gamer, O = cfgOT();
          {
            const loi = cd ? dsKhoa(idx) : "Cấm địa này chưa mở";
            if (loi) return tbErr(ws, M, loi);
          }
          const r = dsRec(idx);
          if (r.VuotAi < 3) return tbErr(ws, M, "Thắng đủ ba tầng để mở thưởng");
          const con = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((i) => cd["PhanThuong" + (i + 1)] && !(r.LuotMoThuong & 1 << i));
          if (!con.length) return tbErr(ws, M, "Đã mở hết thưởng");
          const daMo = 9 - con.length - [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((i) => !cd["PhanThuong" + (i + 1)]).length;
          const gia = het ? O.GiaMoTatCaDanhSon || 250 : daMo < 3 ? 0 : O["GiaMoThuongDanhSonLan" + Math.min(6, daMo - 2)] || 60;
          if (g.Vang < gia) return tbErr(ws, M, "Không đủ vàng");
          g.Vang -= gia;
          const chon = het ? con : [con[Math.floor(Math.random() * con.length)]];
          const pt = [];
          for (const i of chon) {
            r.LuotMoThuong |= 1 << i;
            const p = cd["PhanThuong" + (i + 1)];
            const x = phatThuong(p.CodeName, p.Count || 1, p.Level || 1);
            if (x) pt.push(x);
          }
          db.save();
          send(ws, M, {
            ErrorCode: 0,
            ErrorMessage: null,
            DanhSonIdx: idx,
            OpenedSlot: chon[0],
            OpSlot2: chon[1] ?? -1,
            OpSlot3: chon[2] ?? -1,
            PhanThuongList: pt,
            UpdateUserInfo: { ...upAll(), DanhSon: db.user.DanhSon }
          });
        }
        const TT_MUL = [0.6, 0.8, 1, 1.2];
        const doiRuouInfo = () => {
          const t = /* @__PURE__ */ new Date();
          t.setUTCHours(24, 0, 0, 0);
          return { ErrorCode: 0, ErrorMessage: null, ID: 1, ThoiGianReset: gioLocal(t), ListItem: ["VP_RUOU_TIEM_LUC_0", "VP_RUOU_TIEM_LUC_1", "VP_RUOU_TIEM_LUC_2"] };
        };
        const gioLocal = (t) => new Date(t).toISOString().slice(0, 19);
        function tyThiDon() {
          const now = gioLocal(Date.now());
          db.user.Gamer.KyNgoTyThi = (db.user.Gamer.KyNgoTyThi || []).filter((x) => x.GioDi > now);
          return db.user.Gamer.KyNgoTyThi;
        }
        const KN_TN = [["VP_HOP_VANG", 30], ["VP_TRUYEN_CONG_2", 1e3], ["VP_DOI_TEN_BANG", 400], ["VC3", 600], ["VC2", 200]];
        const TL_MAX = 100, TL_HOI = 30 * 6e4, DN_CHO = [40, 40, 40, 40, 40, 40, 20, 20, 20, 10, 10, 10, 5, 0];
        globalThis.__nhip = () => {
          const u = db.user, t = u.GiaTriThoiGian, nay = ngayLuot(u);
          const now = gioKet.nhip(u, { dnHoi: DN_HOI * 1e3, dnCd: DN_CD * 1e3, smGiay: globalThis.__smGiay });
          if (u.NGsv !== nay) {
            u.NGsv = nay;
            u.Gamer.GhiChuTrongNgay = "";
            u.Gamer.NapHangNgay = 0;
            u.Gamer.HuaNguyenCount = 0;
          }
          if (u.DSngay !== nay) {
            u.DSngay = nay;
            for (const r of u.DanhSon || []) {
              r.VuotAi = 0;
              r.LuotMoThuong = 0;
            }
          }
          if (u.Gamer.NgayLuotGH !== nay) {
            u.Gamer.NgayLuotGH = nay;
            for (const L of [u.GiangHo, u.GiangHoTinhAnh]) for (const r of L || []) for (const x of r.NhiemVu || []) x.T = 0;
          }
          if (t.TheLuc >= TL_MAX) {
            delete t.TLms;
            return;
          }
          if (!t.TLms) t.TLms = now;
          const n = Math.floor((now - t.TLms) / TL_HOI);
          if (n > 0) {
            t.TheLuc = Math.min(TL_MAX, t.TheLuc + n);
            t.TLms += n * TL_HOI;
          }
        };
        const dnCho = () => {
          const p = DN_CHO[Math.min(13, db.user.Gamer.Vip | 0)] * 6e4, a = Date.now() - (db.user.GiaTriThoiGian.DNms || 0), con = a < 0 ? 0 : Math.max(0, p - a);
          return { con, gia: con ? Math.floor(Math.floor(con / 6e4) / (p / 6e4 / 5)) + 1 : 0 };
        };
        const GH_QUET = 10;
        function ghThang(gh, nv, ghIdx, nvIdx, soSao, ta) {
          const drops = [];
          const g = db.user.Gamer;
          g.Bac += nv.BacThuong;
          congExp(nv.ExpThuong);
          const GL = ta ? db.user.GiangHoTinhAnh || (db.user.GiangHoTinhAnh = []) : db.user.GiangHo;
          let rec = GL.find((x) => x.GiangHoIdx === ghIdx);
          if (!rec) {
            rec = { GiangHoIdx: ghIdx, HoanThanh: 0, LuotChoi: 0, NumNhanThuong: 0, NhiemVu: [] };
            GL.push(rec);
          }
          while (rec.NhiemVu.length < gh.NhiemVuList.length) rec.NhiemVu.push({ S: 0, T: 0 });
          const nvr = rec.NhiemVu[nvIdx];
          nvr.S = Math.max(nvr.S, soSao);
          nvr.T += 1;
          rec.LuotChoi += 1;
          if (nvIdx === gh.NhiemVuList.length - 1 && !(rec.HoanThanh > 0)) rec.HoanThanh = 1;
          ghGaSan(rec, gh);
          for (const x of nv.PhanThuong || []) {
            if (Math.random() * 100 >= (x.TiLe || 0) * (GM && GM.DropMul || 1)) continue;
            const code = x.PhanThuongCode, n = x.Count || 1, pre = code.split("_")[0];
            let loai, id = 0, name = code;
            if (pre === "MVC") {
              loai = 11;
              id = themVP("ManhVoCongList", code, n).ID;
            } else if (pre[0] === "M" && cfgTB()[code.slice(1)]) {
              loai = 12;
              id = themVP("ManhTrangBiList", code, n).ID;
            } else if (pre === "TH") {
              loai = 5;
              name = "NV_" + code.slice(3);
              themTanHon(name, n);
            } else if (pre === "VC" || cfgTB()[code]) {
              loai = pre === "VC" ? 3 : 2;
              id = themVatPham(code, 1);
            } else continue;
            drops.push({ Name: name, Count: n, Level: 1, Loai: loai, ID: id, Hero: false, TyLe: x.TiLe });
          }
          tyThiSinh(0.15);
          for (const k of ["CaoNhan", "BanDo", "ThuongNhan", "BangHuu"]) knSinh(k, false, nv);
          if (drops.length) log("== roi do", drops.map((x) => x.Name + "x" + x.Count).join(", "));
          return drops;
        }
        function deTuExp(n) {
          const g = db.user.Gamer, ids = new Set(db.user.DoiHinh.ListRaTran.filter((h) => h > 0));
          for (const x of db.user.HeroList.filter((h) => ids.has(h.HID))) {
            x.Exp = (x.Exp || 0) + n;
            while (x.Level < nvMaxLv() && x.Exp >= x.MaxExp) {
              x.Exp -= x.MaxExp;
              x.Level += 1;
              chiSo(x);
            }
            if (x.Level >= nvMaxLv()) x.Exp = Math.min(x.Exp, x.MaxExp);
          }
        }
        function knSinh(loai, ep, nv) {
          const g = db.user.Gamer, k = "KyNgo" + loai, L = g[k] || (g[k] = []), now = Date.now(), lv = () => {
            const r = Math.random();
            return r < 0.4 ? 0 : r < 0.75 ? 1 : r < 0.93 ? 2 : 3;
          };
          if (loai === "ThuongNhan" || loai === "BangHuu") g[k] = L.filter((x) => Date.parse((x.GioDi || x.Time) + "Z") > now);
          if (g[k].length >= 3 || !ep && Math.random() >= 0.05) return;
          if (loai === "CaoNhan") {
            const l = lv();
            g[k].push({ Exp: nv ? Math.trunc(Math.fround([2, 3, 4, 5][l] * nv.ExpThuong)) : g.Level * [100, 200, 400, 600][l], Loai: l, X: 1, Time: gioLocal(now + (10 + 10 * l) * 6e4) });
          } else if (loai === "BanDo") g[k].push({ Loai: lv(), Time: gioLocal(now + (30 + 30 * Math.floor(Math.random() * 4)) * 6e4) });
          else if (loai === "ThuongNhan") {
            const ban = KN_TN.filter(([v]) => v !== "VP_TRUYEN_CONG_2" && (v !== "VP_DOI_TEN_BANG" || daRa("bangHoi")));
            let [c, gia] = ban[Math.floor(Math.random() * ban.length)];
            if (c.startsWith("VC")) {
              const h = +c[2], ds = Object.keys(cfgVC()).filter((v) => cfgVC()[v].Hang === h);
              c = ds[Math.floor(Math.random() * ds.length)];
            }
            g[k].push({ TenVP: c, Gia: gia, GioDi: gioLocal(now + 2 * 36e5) });
          } else {
            const r = Math.random(), nv2 = randomDeTu(r < 0.6 ? 1 : 2);
            g[k].push({ Ten: nv2, Time: gioLocal(now + 2 * 36e5), Gia: { 1: 200, 2: 800, 3: 2e3 }[cfgNV(nv2).Hang] || 800 });
          }
          log("== ky ngo", loai, "xuat hien");
        }
        const knUp = (extra = {}) => ({ ErrorCode: 0, Gamer: db.user.Gamer, HeroList: db.user.HeroList, VatPhamTieuThuList: db.user.VatPhamTieuThuList, HonNhanVatList: db.user.HonNhanVatList, DoiHinh: db.user.DoiHinh, ...extra });
        function tyThiSinh(tiLe) {
          const L = tyThiDon();
          if (L.length >= 3 || Math.random() >= tiLe) return false;
          const r = Math.random(), loai = r < 0.4 ? 0 : r < 0.75 ? 1 : r < 0.93 ? 2 : 3;
          L.push({ Loai: loai, GioDi: gioLocal(Date.now() + 2 * 3600 * 1e3) });
          log("== ky ngo Tam Ma xuat hien, loai", loai);
          return true;
        }
        let CFG_HC = null;
        const cfgHC = () => CFG_HC || (CFG_HC = (() => {
          try {
            return JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_huyetchien.json"), "utf8"));
          } catch {
            return { NPCTeams: [] };
          }
        })());
        const HC_LOAI = { 1: ["Kho", "Kho", 0.6], 2: ["Bt", "Thuong", 0.5], 3: ["De", "De", 0.4] };
        const HC_BAC = 500, HC_VANG = 10;
        const HC_HOI_SINH_MAX = 12;
        function hcRec() {
          const u = db.user;
          if (!u.HC || !u.HC.doc) u.HC = { doc: {
            Gid: 1,
            Luot: 0,
            Level: -1,
            SaoDatDuoc: 0,
            SaoDangCo: 0,
            LastLevel: 0,
            LastSaoDatDuoc: 0,
            BestLevel: 0,
            BestSao: 0,
            TangMenh: 0,
            TangNgoai: 0,
            TangThanPhap: 0,
            TangKhi: 0,
            DoiThuKho: null,
            DoiThuBt: null,
            DoiThuDe: null,
            TangThuocTinh: true,
            NhanThuong: true,
            TangThuocTinh1: 0,
            TangThuocTinh2: 1,
            TangThuocTinh3: 2,
            IsAlive: true,
            RecordInTop: 0,
            DuDoan: 0
          }, sv: {} };
          return u.HC;
        }
        function hcBocDoiThu(hc) {
          const c = cfgHC(), T = c.NPCTeams, d = hc.doc;
          hc.sv.team = {};
          const loc = (ta) => {
            const L = T.map((t, i) => i).filter((i) => !!T[i].TinhAnh === ta && T[i].DoiHinh.length), du = L.filter((i) => T[i].DoiHinh.length >= 6);
            return du.length ? du : L;
          };
          const thuong = loc(false), tinhAnh = loc(true);
          for (const cls of [1, 2, 3]) {
            const [k] = HC_LOAI[cls];
            const ta = d.Level + 1 >= (c.AiBatDauTinhAnh || 50) && tinhAnh.length && Math.random() * 100 < (c["XacSuatTinhAnh" + k] || 0);
            const pool = ta ? tinhAnh : thuong, idx = pool[Math.floor(Math.random() * pool.length)];
            hc.sv.team[cls] = idx;
            d["DoiThu" + k] = { NPCTeam: T[idx].DoiHinh[0].CodeName, SaoReward: c["SaoReward" + k] || 1 };
          }
        }
        const hcGiaHoiSinh = (hc) => 20 * ((hc.sv.hoiSinh || 0) + 1);
        const hcNgay = () => ngayLuot(db.user);
        function hcNhan(hc) {
          const pt = (hc.doc.NhanThuong ? [] : hc.sv.cho || []).map(([c, n]) => phatThuong(c, n)).filter(Boolean);
          hc.doc.NhanThuong = true;
          hc.sv.cho = [];
          return pt;
        }
        function hcKetThuc(hc) {
          const d = hc.doc, pt = hcNhan(hc);
          if (d.Level >= 0) {
            d.LastLevel = d.Level;
            d.LastSaoDatDuoc = d.SaoDatDuoc;
          }
          Object.assign(d, { Level: -1, SaoDatDuoc: 0, SaoDangCo: 0, TangMenh: 0, TangNgoai: 0, TangThanPhap: 0, TangKhi: 0, TangThuocTinh: true, NhanThuong: true, IsAlive: true });
          hc.sv = {};
          return pt;
        }
        function hcThuongXem(hc) {
          const L = hc.sv.cho || [];
          return L.map(([c, n]) => ({ Name: c, Count: n, Level: 1, Loai: c === "BAC" ? 0 : c === "VANG" ? 1 : 4, ID: 0, Hero: false, TyLe: 0 }));
        }
        function hcResp(hc, extra) {
          return {
            ErrorCode: 0,
            ErrorMessage: null,
            HuyetChienInfo: hc.doc,
            PhanTramBuff: 0,
            PhanThuong: hc.doc.NhanThuong ? null : { ErrorCode: 0, ErrorMessage: null, PhanThuongList: hcThuongXem(hc), UpdateUserInfo: null },
            UpdateUserInfo: upAll(),
            TienHoiSinh: "VANG",
            GiaTienHoiSinh: hcGiaHoiSinh(hc),
            ConLuot: hc.ngay !== hcNgay(),
            HoiSinhConLai: Math.max(0, HC_HOI_SINH_MAX - (hc.sv.hoiSinh || 0)),
            ThuongTuNhan: [],
            ...extra
          };
        }
        const HC_CS = ["Menh", "Ngoai", "ThanPhap", "Khi"];
        const SV_KEYS = ["DSngay", "LMsv", "BBsv", "HC", "LKsv", "QMD", "BCsv", "DNsv", "TVsv", "NGsv", "BCHsv", "TTDsv", "GHsv", "SMsv2", "BKsv2", "LDsv2"];
        const uiSach = () => {
          const o = { ...db.user };
          for (const k of SV_KEYS) delete o[k];
          return o;
        };
        const LK_MAX = 1e4;
        const lkLuotVip = (v) => v <= 2 ? 6 : v >= 14 ? 18 : v + 4;
        const lkGiaMua = (c) => c < 2 ? 10 : c < 6 ? 20 : c <= 14 ? 30 : 50;
        const lkTile = (r) => 1 - Math.log10(Math.min(LK_MAX, Math.max(1, r))) / 4;
        const lkDiem10p = (r) => Math.max(1, Math.round(5 + 45 * lkTile(r)));
        const LK_MOC = [[1, 1e3, 100], [2, 500, 200], [4, 200, 300], [8, 100, 400], [16, 50, 500], [32, 10, 600], [64, 1, 800]];
        const LK_HO = ["Lý", "Trần", "Vương", "Triệu", "Tiêu", "Mộ Dung", "Âu Dương", "Đoàn", "Hoàng", "Lâm", "Tạ", "Công Tôn", "Đông Phương", "Nhạc", "Lệnh Hồ", "Tư Mã"];
        const LK_TEN = ["Phong", "Vân", "Kiếm", "Long", "Hàn", "Tuyết", "Thiên", "Nguyệt", "Hạo", "Minh", "Lăng", "Dao", "Tịch", "Sương", "Bạch", "Vũ", "Khiết", "Hùng"];
        function lkRng(seed) {
          let x = seed * 2654435761 >>> 0 || 1;
          return () => {
            x ^= x << 13;
            x >>>= 0;
            x ^= x >>> 17;
            x ^= x << 5;
            x >>>= 0;
            return x / 4294967296;
          };
        }
        const lkSeed = (r) => {
          const d = db.user.LKsv && db.user.LKsv.doi;
          return d && d[r] || r;
        };
        function lkBot(r) {
          const seed = lkSeed(r), rnd = lkRng(seed + 7), pool = [...new Set(cfgHC().NPCTeams.flatMap((t) => t.DoiHinh.map((h) => h.CodeName)))];
          const nv = [];
          while (nv.length < 6 && pool.length) nv.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
          const name = LK_HO[Math.floor(rnd() * LK_HO.length)] + " " + LK_TEN[Math.floor(rnd() * LK_TEN.length)] + (r > 9 ? "" : " (cao thủ)");
          const lech = rnd() * 0.12 - 0.06, lv = db.user.Gamer && db.user.Gamer.Level || 30;
          return { r, seed, gid: 1e6 + r, name, level: Math.max(1, Math.min(200, lv + Math.round((lkTile(r) - 0.5) * 12 + lech * 50))), nv, mul: 0.75 + 0.35 * lkTile(r) + lech };
        }
        function lkDoiCho(hMinh, hBot) {
          const sv = db.user.LKsv, d = sv.doi || (sv.doi = {}), s = lkSeed(hBot);
          delete d[hBot];
          if (s !== hMinh) d[hMinh] = s;
          else delete d[hMinh];
          const ks = Object.keys(d);
          if (ks.length > 300) for (const k of ks.slice(0, ks.length - 300)) delete d[k];
        }
        function lkDanh(b, mul) {
          const { simulate } = require_battle();
          const me = doiMinh(), tb = (f) => me.reduce((a, u) => a + (u[f] || 0), 0) / Math.max(1, me.length);
          const foes = b.nv.slice(0, Math.max(1, me.length)).map((c, i) => ({
            ...cfgNV(c),
            HID: 101 + i,
            Name: c,
            Costume: c,
            SkillGoc: cfgNV(c).VoCongMacDinhStr,
            SkillGocLevel: (me[i] || {}).SkillGocLevel || 1,
            // bot thu i soi chi so de tu thu i ben minh (truoc lay trung binh ca doi: doi co 1 de tu manh ganh thi bot luon yeu, khong bao gio thang)
            Menh: ((me[i] || {}).Menh || tb("Menh")) * mul,
            Ngoai: ((me[i] || {}).Ngoai || tb("Ngoai")) * mul,
            ThanPhap: ((me[i] || {}).ThanPhap || tb("ThanPhap")) * mul,
            Noi: ((me[i] || {}).Noi || tb("Noi")) * mul,
            PosX: (me[i] || {}).PosX != null ? me[i].PosX : Math.floor(i / 3),
            PosY: (me[i] || {}).PosY != null ? me[i].PosY : 1 + i % 3
          }));
          return simulate(me, foes, { name1: db.user.Gamer.DisplayName, name2: b.name, khiThe1: db.user.Gamer.KhiThe });
        }
        function thuNguoi(gid, noiDung) {
          const b = bbDong(gid, 1);
          thuHeThong(noiDung);
          Object.assign(db.user.MailList[0], { GID: gid, Type: 1, Ten: b.DisplayName, Nv: b.Nv, Cap: b.Level });
        }
        const CHAT_Y = [
          [/chao|hello|\bhi\b|\balo\b/, ["Chào chưởng môn!", "Chào huynh đài, hôm nay luyện công chưa?"]],
          [/hanh tau|qua ai|ai nay|bi ket|ket ai/, ["Kẹt ải thì nâng võ công với cường hóa vũ khí trước đã.", "Đổi chỗ đứng trong trận hình rồi đánh lại thử xem."]],
          [/duyen|de tu|dai hiep|thu nhan/, ["Đủ duyên phận thì đệ tử mạnh lên thấy rõ.", "Đệ tử trùng thì đổi thành tàn hồn, gom đủ là gọi thêm được người."]],
          [/\bbac\b|ngheo|vay tien/, ["Thách đấu có cược bạc, thắng là có thêm vốn.", "Nhớ nhận quà mỗi ngày."]],
          [/ruou|the luc/, ["Mời rượu đi, cả hai cùng thêm thể lực.", "Hết thể lực thì ghé thành mời rượu vài người."]],
          [/tay doc|diet ma|au duong/, ["Tây Độc trâu lắm, cứ đánh đều tay là được.", "Đánh Tây Độc nhớ xem lúc nào lão hồi sinh."]],
          [/vo cong|chieu thuc|bi kip/, ["Lắp thêm chiêu thức thì chiêu riêng của đệ tử vẫn còn.", "Nội công với bộ pháp cũng đừng bỏ trống."]],
          [/cam on|thanks/, ["Không có gì, người trong giang hồ cả mà."]]
        ];
        const CHAT_K = ["Nói chí phải.", "Để ta nghĩ thêm đã.", "Ta cũng đang luyện công đây.", "Hôm nào rảnh thì tỷ thí một trận nhé.", "Giang hồ dạo này đông vui thật."];
        const chonMot = (L) => L[Math.floor(Math.random() * L.length)];
        const chatDap = (s) => {
          const t = bbKhongDau(s), y = CHAT_Y.find((x) => x[0].test(t));
          return chonMot(y ? y[1] : CHAT_K);
        };
        function chatNguoi() {
          bcRec();
          const ds = bcDanhSach(5).map((b) => bbDong(b.id, 1)).concat(bbRec().filter((x) => x.Status === 1).map((x) => bbDong(x.GID, 1)));
          return ds;
        }
        const chatDong = (x, nd, luc) => ({ GID: x.GID, Ten: x.DisplayName, Cap: x.Level, Nv: x.Nv, Content: nd, Luc: luc });
        function chatRec() {
          const u = db.user;
          if (!u.CHsv || !Array.isArray(u.CHsv.L)) {
            const N = chatNguoi(), now = Date.now();
            u.CHsv = { L: [chatDong(N[0], "Có ai đang ở trong thành không?", now - 54e4), chatDong(N[1], "Có đây, vừa đi hành tẩu về.", now - 48e4), chatDong(N[2], "Ai thiếu thể lực thì ghé uống rượu nào.", now - 12e4)] };
          }
          return u.CHsv.L;
        }
        function thuHeThong(noiDung) {
          const L = db.user.MailList || (db.user.MailList = []);
          L.unshift({ Id: L.reduce((m, x) => Math.max(m, x.Id | 0), 0) + 1, GID: 0, Type: 2, Content: noiDung, Status: 0, Luc: Date.now(), RemoveTime: gioLocal(Date.now() + 7 * 864e5) });
          if (L.length > 50) L.length = 50;
        }
        function lkBiKhieuChien(L) {
          const sv = db.user.LKsv, now = Date.now(), buoc = 72e5;
          if (!sv.kc) {
            sv.kc = now;
            return;
          }
          let n = Math.floor((now - sv.kc) / buoc);
          if (n <= 0) return;
          const slot0 = Math.floor(sv.kc / buoc);
          sv.kc += n * buoc;
          n = Math.min(n, 5);
          if (!(L.Hang < LK_MAX) || !(db.user.DoiHinh && db.user.DoiHinh.ListRaTran || []).length) return;
          const dong = [];
          for (let i = 0; i < n; i++) {
            const rnd = lkRng(slot0 + i + L.Hang);
            if (rnd() > 0.6) continue;
            const H = L.Hang, a = Math.min(LK_MAX, H + 1 + Math.floor(rnd() * Math.max(1, Math.ceil(H * 0.1))));
            if (a === H) continue;
            const b = lkBot(a), kq = lkDanh(b, b.mul), botThang = kq.win !== 1;
            if (botThang) {
              lkDoiCho(H, a);
              L.Hang = a;
              sv.thu = H;
            }
            dong.push(`${b.name} (hạng ${a}) khiêu chiến: ${botThang ? `bạn thua, tụt xuống hạng ${a}` : "bạn thắng, giữ hạng " + H}`);
            log("== LuanKiem bi khieu chien", H, "boi", a, "x" + b.mul.toFixed(2), botThang ? "thua" : "thang", "-> hang", L.Hang);
          }
          if (dong.length) thuHeThong("Luận Kiếm: " + dong.join(". ") + (sv.thu && sv.thu < L.Hang ? ". Vào Luận Kiếm để phục thù." : "."));
        }
        function lkRec() {
          const u = db.user, L = u.LuanKiem;
          u.LKsv = u.LKsv || {};
          if (!(L.Hang >= 1)) L.Hang = LK_MAX;
          const ngay = ngayLuot(u);
          if (u.LKsv.ngay !== ngay) {
            u.LKsv.ngay = ngay;
            L.LuotLuanKiem = 0;
            u.Gamer.GhiChuTrongNgay = (u.Gamer.GhiChuTrongNgay || "").replace(/MuaLuanKiemKNB\d+;/g, "");
          }
          if (lkKhoa()) return L;
          if (!u.LKsv.mo) {
            u.LKsv.mo = 1;
            L.DiemTichLuy = 0;
            L.LastTimeGetDiem = gioLocal(Date.now());
            u.LKsv.kc = Date.now();
          }
          const now = Date.now(), last = Date.parse((L.LastTimeGetDiem || "2000-01-01T00:00:00") + "Z") || 0, buoc = 6e5;
          let n = Math.floor((now - last) / buoc);
          if (n > 0) {
            const cap = n > 36;
            n = Math.min(n, 36);
            L.DiemTichLuy += n * lkDiem10p(L.Hang);
            L.LastTimeGetDiem = gioLocal(cap ? now : last + n * buoc);
          }
          lkBiKhieuChien(L);
          for (const [bit, h] of LK_MOC) if (L.Hang <= h) L.RewardTopMask |= bit;
          return L;
        }
        function lkDoiThu(L) {
          const H = L.Hang, ds = /* @__PURE__ */ new Set();
          for (const p of [0.01, 0.03, 0.06, 0.1, 0.15]) {
            const r = H - Math.max(1, Math.ceil(H * p));
            if (r >= 1) ds.add(r);
          }
          const thu = db.user.LKsv.thu;
          if (thu && thu < H) {
            ds.delete([...ds].pop());
            ds.add(thu);
          } else delete db.user.LKsv.thu;
          for (let r = H - 1; ds.size < 5 && r >= 1; r--) ds.add(r);
          for (let r = H + 1; ds.size < 5 && r <= LK_MAX; r++) ds.add(r);
          db.user.LKsv.ds = [...ds].sort((a, b) => a - b);
          return db.user.LKsv.ds;
        }
        function lkDong(r, L) {
          const g = db.user.Gamer;
          if (r === L.Hang) return {
            GID: g.ID,
            BotID: 0,
            Name: g.DisplayName,
            Level: g.Level,
            Hang: r,
            Desc: "",
            EnableKhieuChien: false,
            NhanVats: db.user.DoiHinh.ListRaTran.map((h) => (db.user.HeroList.find((x) => x.HID === h) || {}).Name).filter(Boolean)
          };
          const b = lkBot(r);
          return {
            GID: b.gid,
            BotID: r,
            Name: b.name,
            Level: b.level,
            Hang: r,
            EnableKhieuChien: true,
            NhanVats: b.nv,
            Desc: (r === db.user.LKsv.thu ? "Vừa cướp hạng của bạn · " : "") + "Sức mạnh ~" + Math.round(b.mul * 100) + "% đội mình"
          };
        }
        function lkDoiThuong(L) {
          const m = L.RewardTopMask;
          return LK_MOC.map(([bit, h, v]) => ({
            AvatarCodeName: "VP_BOI_DUONG_DAN",
            RewardDesc: v + " Bồi Dưỡng Đan",
            MoTaDesc: "Đạt hạng " + h,
            IsLinhThuong: true,
            CodeDoiThuong: bit,
            IsActive: (m & bit) !== 0 && (m & bit << 16) === 0
          })).concat([
            { AvatarCodeName: "VP_LUAN_KIEM_LENH", RewardDesc: "2 lệnh + 20000 bạc", MoTaDesc: "Đổi 1000 điểm", IsLinhThuong: false, CodeDoiThuong: 0, IsActive: L.DiemTichLuy >= 1e3 },
            { AvatarCodeName: "VP_LUAN_KIEM_LENH", RewardDesc: "200 vàng + 3 lệnh", MoTaDesc: "Đổi 10000 điểm", IsLinhThuong: false, CodeDoiThuong: 1, IsActive: L.DiemTichLuy >= 1e4 }
          ]);
        }
        const TT_DN = [10, 20, 30, 40, 50, 60, 80, 100, 120, 140, 160, 190, 220, 250, 280, 350, 400, 500, 600, 700, 800];
        const TT_VC = [5, 10, 20, 30, 40, 50, 60, 70, 80, 100, 120, 140, 160, 180, 200, 250, 300, 350, 400, 450, 500];
        const TT_LK = [9900, 9e3, 8e3, 7e3, 6e3, 5e3, 4e3, 3e3, 2e3, 1e3, 900, 800, 700, 600, 500, 400, 300, 200, 100, 90, 80, 70, 60, 50, 40, 30, 20, 18, 16, 14, 12, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
        function ttCapNhat() {
          const u = db.user, dh = u.DanhHieu || (u.DanhHieu = {});
          const dem = (a, n, buoc) => {
            let i = 0;
            while (i < a.length && a[i] <= n) i++;
            const cuoi = a[a.length - 1];
            return i < a.length ? i : n > cuoi ? a.length + Math.floor((n - cuoi) / buoc) : a.length;
          };
          const lk = (h) => {
            if (!(h > 0)) return 0;
            const i = TT_LK.findIndex((x) => x <= h);
            return i < 0 ? 0 : i + 1;
          };
          const ghMax = (u.GiangHo || []).filter((r) => r.HoanThanh > 0).reduce((a, r) => Math.max(a, r.GiangHoIdx), -1);
          const ghN = cfgGH().length || 99;
          const gh = ghMax < 3 ? 0 : ghMax < ghN ? ghMax - 2 : ghN - 3;
          const hc = u.HC && u.HC.doc ? Math.floor(Math.max(0, u.HC.doc.BestLevel || 0) / 5) : 0;
          const tang = {};
          for (const [k, v] of [
            ["DungSiXungTran", dem(TT_DN, dh.LuotDongNhan || 0, 500)],
            ["TuyTamVoHoc", dem(TT_VC, dh.LuotGhepVC || 0, 100)],
            ["QuyTanThanPhan", u.Gamer.Vip | 0],
            ["ThanhDanhHienHach", lk(u.LuanKiem && u.LuanKiem.Hang)],
            ["GiangHoHaoKiet", gh],
            ["DucHuyetPhanChien", hc],
            ["LienMinhThanhVien", u.LienMinh ? u.LienMinh.TuNghiaLevel | 0 : 0]
          ]) {
            if (v > (dh[k] || 0)) {
              tang[k] = [dh[k] || 0, v];
              dh[k] = v;
            } else if (dh[k] == null) dh[k] = 0;
          }
          if (Object.keys(tang).length) {
            log("== ThanhTuu", JSON.stringify(tang));
            db.save();
          }
          const kt = (v) => (v | 0) < 1 ? 0 : (v | 0) * 10, con = (k) => dh[k] && Date.parse(dh[k] + "Z") > Date.now();
          const khGH = kt(dh.GiangHoHaoKiet), vipE = (dh.QuyTanThanPhan | 0) < 1 ? 0 : (dh.QuyTanThanPhan | 0) * 5;
          let khi = khGH + (vipE > 0 ? Math.trunc(Math.fround(khGH * vipE) / 100) : 0) + kt(dh.ThanhDanhHienHach) + kt(dh.DucHuyetPhanChien) + kt(dh.DungSiXungTran) + kt(dh.TuyTamVoHoc) + kt(dh.LienMinhThanhVien);
          for (const nhom of [
            [["ThienHaVoSong", 40], ["VoDuLuanBi", 35], ["NhatDaiTonSu", 30], ["NgaoThiQuanHung", 20], ["HanHuuDichThu", 15], ["LoHoaThuanThanh", 10], ["GiaKinhTuuThuc", 5]],
            [["KinhTamDongPhach", 40], ["KinhThienDongDia", 30], ["KinhTheHaiTuc", 20], ["ThanCongCaiThe", 10]],
            [["DangPhongTaoCuc", 40]]
          ]) {
            const x = nhom.find(([k]) => con(k));
            if (x) khi += x[1];
          }
          u.Gamer.KhiThe = khi;
          return dh;
        }
        const lkDaMua = () => +(((db.user.Gamer.GhiChuTrongNgay || "").match(/MuaLuanKiemKNB(\d+);/) || [])[1] || 0);
        const LK_CON = "Mới dùng dưới 3 lượt, đánh thêm rồi hãy thêm lượt";
        function lkResp() {
          const L = lkRec(), ds = lkDoiThu(L);
          const top = [.../* @__PURE__ */ new Set([...ds, L.Hang])].sort((a, b) => a - b).map((r) => lkDong(r, L));
          const top10 = Array.from({ length: 10 }, (_, i) => lkDong(i + 1, L));
          return {
            ErrorCode: 0,
            ErrorMessage: null,
            TichDiemDescription: `Mỗi 10 phút nhận ${lkDiem10p(L.Hang)} điểm thưởng`,
            SoLuotKhieuChien: lkLuotVip(db.user.Gamer.Vip),
            LuotConLai: Math.max(0, lkLuotVip(db.user.Gamer.Vip) - L.LuotLuanKiem),
            GiaMuaLuot: lkGiaMua(lkDaMua()),
            MuaDuoc: L.LuotLuanKiem >= 3,
            UserInfoResponse: { ErrorCode: 0, LuanKiem: L, DanhHieu: ttCapNhat() },
            TopLuanKiem: top,
            Top10: top10,
            ListDoiThuong: lkDoiThuong(L)
          };
        }
        const lkPT = (pt) => ({ ErrorCode: 0, ErrorMessage: null, PhanThuongList: pt, UpdateUserInfo: { ...upAll(), LuanKiem: db.user.LuanKiem } });
        let CFG_QMD = null;
        const cfgQMD = () => CFG_QMD || (CFG_QMD = (() => {
          try {
            return JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_qmd.json"), "utf8"));
          } catch {
            return { DanhSachNPC: [] };
          }
        })());
        const QMD_POS = [[-0.5, 0.3], [0.5, 0.3], [-0.5, 0.8], [0.5, 0.8]];
        const qmdNgauNhien = (L, n, bo = []) => {
          const a = L.filter((x) => !bo.includes(x));
          const o = [];
          while (o.length < n && a.length) o.push(a.splice(Math.floor(Math.random() * a.length), 1)[0]);
          return o;
        };
        function qmdChiSoNV(name, lv) {
          const c = cfgNV(name), f = (k) => Math.round((c[k] || 0) + (c[k + "TT"] || 0) * (lv - 1));
          return { Menh: f("Menh"), Ngoai: f("Ngoai"), Than: f("ThanPhap"), Khi: f("Noi") };
        }
        function qmdThuTuDoi() {
          const D = cfgQMD().DanhSachNPC;
          return D.map((t, i) => [+(t.Mota.match(/\d+/) || [i])[0], i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
        }
        function qmdDatNPC(info) {
          const c = cfgQMD(), ord = qmdThuTuDoi(), idx = ord[(info.NPCAi - 1) % ord.length], team = c.DanhSachNPC[idx].NPCs;
          info.NPCIdx = idx;
          info.NPCList = qmdNgauNhien([...c.DeTu1Sao, ...c.DeTu2Sao, ...c.DeTu3Sao], team.length);
          info.NPCName = info.NPCList[0];
        }
        function qmdLuaChon(info) {
          const c = cfgQMD(), st = info.State;
          for (const k of [1, 2, 3]) {
            info["NextChoice" + k] = "";
            info["Choice" + k + "ChiSo"] = null;
          }
          if (st < 1 || st >= 17) return;
          const nvO = Math.floor((st - 1) / 4) + 1;
          if (!info["NV" + nvO]) {
            const [x, y] = QMD_POS[nvO - 1];
            info["NV" + nvO] = { Name: "", Skill1: "", Skill2: "", Skill3: "", DHPosX: x, DHPosY: y, ChienThuat: { ChienThuat: 0, BaoVeDongDoi: 0, TanCongSlotList: [] } };
          }
          const loai = (st - 1) % 4, daCo = [1, 2, 3, 4].map((i) => info["NV" + i] && info["NV" + i].Name).filter(Boolean);
          let ds;
          if (loai === 0) {
            ds = [];
            for (let k = 0; k < 3; k++) {
              const r = Math.random(), pool = r < 0.6 ? c.DeTu1Sao : r < 0.9 ? c.DeTu2Sao : c.DeTu3Sao;
              ds.push(qmdNgauNhien(pool, 1, [...daCo, ...ds])[0] || qmdNgauNhien(c.DeTu1Sao, 1, [...daCo, ...ds])[0]);
            }
          } else ds = qmdNgauNhien([c.ChieuThuc, c.NoiCong, c.BoPhap][loai - 1], 3);
          ds.forEach((x, k) => {
            info["NextChoice" + (k + 1)] = x;
            if (loai === 0) info["Choice" + (k + 1) + "ChiSo"] = qmdChiSoNV(x, c.DeTuLevel || 200);
          });
        }
        function qmdMoi(info) {
          for (const i of [1, 2, 3, 4]) info["NV" + i] = null;
          info.State = 1;
          qmdLuaChon(info);
        }
        function qmdRec() {
          const u = db.user, c = cfgQMD();
          if (!u.QMD || !u.QMD.info) {
            const info = {
              ID: 1,
              NV1: null,
              NV2: null,
              NV3: null,
              NV4: null,
              NPCName: "",
              NPCList: [],
              NPCIdx: 0,
              NPCAi: 1,
              NVLevel: c.DeTuLevel || 200,
              SkillLevel: c.VoCongLevel || 7,
              NextChoice1: "",
              NextChoice2: "",
              NextChoice3: "",
              Choice1ChiSo: null,
              Choice2ChiSo: null,
              Choice3ChiSo: null,
              State: 0,
              IsLose: false,
              IsHave1Sao: false
            };
            qmdDatNPC(info);
            qmdMoi(info);
            u.QMD = { info, sv: { best: 0 } };
          }
          return u.QMD;
        }
        const QMD_HANG = [[1, 1200, 120, "Quang Minh Giáo Chủ"], [2, 1e3, 100, "Quang Minh Pháp Vương"], [3, 900, 90, "Quang Minh Sứ Giả"], [7, 800, 80, ""], [12, 700, 70, ""], [16, 600, 60, ""], [20, 500, 50, ""]];
        const BC_ID0 = 2e6;
        const bcLuotVip = (v) => v < 4 ? 6 : v >= 13 ? 11 : [7, 7, 8, 8, 9, 9, 9, 10, 10][v - 4];
        function bcRec() {
          const u = db.user, ngay = ngayLuot(u);
          u.BCsv = u.BCsv || {};
          if (u.BCsv.ngay !== ngay) {
            u.BCsv.ngay = ngay;
            u.BCsv.ngayN = (u.BCsv.ngayN || 0) + 1;
            u.GiaTriThoiGian.LuotBatCoc = 0;
            u.BCsv.td = 0;
            u.Gamer.ThangThachDauList = [];
          }
          if (u.GiaTriThoiGian.LuotBatCoc == null) u.GiaTriThoiGian.LuotBatCoc = 0;
          return u.BCsv;
        }
        const DN_CD = 30, DN_HOI = 3 * 60, DN_VANG = 2, DN_BOT = 4;
        const dnMauGoc = (lv) => Math.round(3e6 * Math.pow(1.25, lv - 1));
        function dnRec() {
          const u = db.user;
          if (!u.DNsv) u.DNsv = { lv: 1, start: Date.now(), dur: 0, lastTop: [] };
          const v = u.DNsv;
          if (v.mau == null || v.mau <= 0 && Date.now() >= v.start) {
            v.orig = dnMauGoc(v.lv);
            v.mau = v.orig;
            v.top = {};
            v.luot = 0;
            v.tong = 0;
            v.next = 0;
            v.botT = {};
            if (v.start > Date.now()) v.start = Date.now();
          }
          return v;
        }
        const dnTen = (gid) => gid === 1 ? db.user.Gamer.DisplayName : bcBot(gid).name;
        const dnLv = (gid) => gid === 1 ? db.user.Gamer.Level : bcBot(gid).level;
        function dnTop(top) {
          return Object.entries(top || {}).map(([k, t]) => ({ Gid: +k, Name: dnTen(+k), Level: dnLv(+k), HitCount: t.hit, TotalThuongTon: Math.round(t.dmg), IsLastHit: !!t.last })).sort((a, b) => b.TotalThuongTon - a.TotalThuongTon).slice(0, 10);
        }
        function dnResp(v) {
          return {
            ErrorCode: 0,
            ErrorMessage: null,
            LevelDongNhan: v.lv,
            MauDongNhan: Math.max(0, Math.round(v.mau)),
            MauDongNhanOrig: v.orig,
            TimeStartDongNhan: gioLocal(v.start),
            NextBattleTime: gioLocal(v.next || 0),
            LastTop10: v.lastTop || [],
            LuotDanh: v.luot || 0,
            TotalThuongTon: Math.round(v.tong || 0),
            Top10: v.mau > 0 ? dnTop(v.top) : [],
            DurationLastBattle: v.dur || 0
          };
        }
        function dnDanh(v) {
          const { simulate } = require_battle();
          const me = doiMinh(), tb = (f) => me.reduce((a, x) => a + (x[f] || 0), 0) / Math.max(1, me.length), k = 1 + 0.1 * (v.lv - 1);
          const boss = {
            ...cfgNV("NC_DONG_NHAN_COC"),
            HID: 101,
            Name: "NC_DONG_NHAN_COC",
            Costume: "NC_DONG_NHAN_COC",
            SpawnType: 1,
            PosX: 0,
            PosY: 2,
            Menh: v.mau / 8,
            Ngoai: tb("Ngoai") * 0.7 * k,
            ThanPhap: tb("ThanPhap") * 0.8 * k,
            Noi: tb("Noi") * k
          };
          const r = simulate(me, [boss], { name1: db.user.Gamer.DisplayName, name2: cfgNV("NC_DONG_NHAN_COC").TenHienThi || "Tây Độc", type: 1, maxT: 30 });
          return { dmg: Math.min(v.mau, r.replay.Team1Data.TongDamage || 0), replay: r.replay, duration: r.duration };
        }
        function dnHenGio(ws, v) {
          clearTimeout(globalThis.__dnHen);
          const ms = v.start - Date.now();
          if (ms > 0) globalThis.__dnHen = setTimeout(() => {
            try {
              send(ws, "NotifyInTimeDanhDongNhan", dnResp(dnRec()));
              db.save();
            } catch {
            }
          }, ms + 500);
        }
        function bcBot(id) {
          const seed = id - BC_ID0, rnd = lkRng(seed + 99), pool = [...new Set(cfgHC().NPCTeams.flatMap((t) => t.DoiHinh.map((h) => h.CodeName)))];
          const nv = [];
          while (nv.length < 6 && pool.length) nv.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
          const name = LK_HO[Math.floor(rnd() * LK_HO.length)] + " " + LK_TEN[Math.floor(rnd() * LK_TEN.length)] + " " + LK_TEN[Math.floor(rnd() * LK_TEN.length)];
          const lv = Math.max(16, Math.min(150, (db.user.Gamer.Level || 1) - 10 + Math.floor(rnd() * 16)));
          return { id, name, level: lv, vip: Math.floor(rnd() * 8), nv, mul: 0.5 + 0.35 * rnd() };
        }
        const bcTuLK = (gid) => {
          const b = lkBot(gid - 1e6);
          return { id: gid, name: b.name, level: b.level, vip: 0, nv: b.nv, mul: b.mul };
        };
        const BB_ID0 = BC_ID0 + 5e5, BB_CHO = 3e4;
        const bbKhongDau = (t) => String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
        function bbDong(gid, st) {
          const b = gid >= BC_ID0 ? bcBot(gid) : bcTuLK(gid);
          return { GID: gid, DisplayName: b.name, Level: b.level, Status: st, Vip: b.vip, Online: true, DanhSonCount: 0, Nv: b.nv[0] };
        }
        function bbRec() {
          const u = db.user;
          if (!Array.isArray(u.BanBeList)) u.BanBeList = [];
          if (!u.BBsv || typeof u.BBsv !== "object") {
            u.BBsv = { t: {} };
            if (!u.BanBeList.length) u.BanBeList.push(bbDong(BB_ID0 + 1, 1), bbDong(BB_ID0 + 2, 1), bbDong(BB_ID0 + 3, 1), bbDong(BB_ID0 + 4, 2));
          }
          const t = u.BBsv.t || (u.BBsv.t = {});
          for (const x of u.BanBeList) if (x.Status === 0 && Date.now() - (t[x.GID] || 0) > BB_CHO) {
            x.Status = 1;
            delete t[x.GID];
            thuNguoi(x.GID, "Đã nhận lời kết bạn. Từ nay gặp nhau trong thành thì cùng nâng chén nhé!");
          }
          const tl = u.BBsv.tl || [], den = tl.filter((x) => Date.now() - x.luc > BB_CHO);
          if (den.length) {
            u.BBsv.tl = tl.filter((x) => !den.includes(x));
            for (const x of den) if (u.BanBeList.some((v) => v.GID === x.gid && v.Status === 1)) thuNguoi(x.gid, chatDap(x.nd));
          }
          return u.BanBeList;
        }
        function bbGui(ws, M) {
          db.save();
          const up = { ErrorCode: 0, BanBeList: db.user.BanBeList };
          send(ws, M, { ErrorCode: 0, ErrorMessage: null, UpdateInfo: up, UpdateUserInfo: up });
        }
        function bcDanhSach(n) {
          const k = (db.user.BCsv.ngayN || 0) * 1e3;
          return Array.from({ length: n }, (_, i) => bcBot(BC_ID0 + k + i + 1));
        }
        const TD_BUOC = 0.012, tdMul = (id) => (db.user.BCsv.tdM || 0.85) + 0.1 * (lkRng(id + 777)() - 0.5);
        function bcDanh(b, mulM = b.mul) {
          const { simulate } = require_battle();
          const me = doiMinh(), tb = (f) => me.reduce((a, u) => a + (u[f] || 0), 0) / Math.max(1, me.length);
          const foes = b.nv.slice(0, Math.max(1, me.length)).map((c, i) => ({
            ...cfgNV(c),
            HID: 101 + i,
            Name: c,
            Costume: c,
            SkillGoc: cfgNV(c).VoCongMacDinhStr,
            SkillGocLevel: (me[i] || {}).SkillGocLevel || 1,
            Menh: tb("Menh") * mulM,
            Ngoai: tb("Ngoai") * mulM,
            ThanPhap: tb("ThanPhap") * mulM,
            Noi: tb("Noi") * mulM,
            PosX: Math.floor(i / 3),
            PosY: 1 + i % 3
          }));
          const r = simulate(me, foes, { name1: db.user.Gamer.DisplayName, name2: b.name, khiThe1: db.user.Gamer.KhiThe });
          return { win: r.win === 1, replay: r.replay };
        }
        const g3dRong = {
          ID: 0,
          UserName: "",
          Level: 1,
          CodeNameVuKhi: "",
          CodeNameAvatar: "",
          CostumeName: "",
          ThanThuName: "",
          ThanThuQuality: 0,
          NoiCong: "",
          BoPhap: "",
          IsOnline: false,
          SID: 1,
          KhiThe: 0,
          ThuCuoi: "",
          Vip: 0,
          LienMinhID: 0,
          ghiChuTrongNgay: "",
          DanhHieuType: 0,
          GiangHoCount: 0,
          PosInHome: { X: 0, Y: 0, Z: 0, isNienThu: false }
        };
        const g3d = (b) => {
          const r = lkRng(b.id);
          return {
            ...g3dRong,
            ID: b.id,
            UserName: b.name,
            Level: b.level,
            CodeNameAvatar: b.nv[0],
            Vip: b.vip,
            PosInHome: { X: -0.3 + 0.4 * r(), Y: 0.19, Z: -3.8 + 10.4 * r(), isNienThu: false }
          };
        };
        function g3dToi() {
          const g = db.user.Gamer, h0 = db.user.HeroList.find((x) => x.HID === db.user.DoiHinh.ListRaTran.find((h) => h > 0));
          const pet = petDangDung();
          return {
            ...g3dRong,
            ID: g.ID,
            UserName: g.DisplayName,
            Level: g.Level,
            CodeNameAvatar: h0 ? h0.Name : "",
            Vip: g.Vip,
            IsOnline: true,
            KhiThe: g.KhiThe || 0,
            PosInHome: { ...g3dRong.PosInHome },
            ...pet ? { ThanThuName: pet.codename, ThanThuQuality: pet.Quality | 0 } : {}
          };
        }
        let CFG_DTLM = null, CFG_CTLM = null;
        const cfgDTLM = () => {
          if (!CFG_DTLM) {
            CFG_DTLM = JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_doithuonglm.json"), "utf8"));
            CFG_DTLM.Bac2.SoLuong = LM_DOI_BAC;
          }
          return CFG_DTLM;
        };
        const LM_DOI_BAC = 1e6, LM_NV_BAC = 1250;
        const lmDoiMo = (c) => {
          const P = globalThis.PB, k = c.CodeName;
          if (k === "VP_CUSTOM_2") return false;
          if (k === "VP_NGUYEN_KHI_DAN") return daRa("nguyenKhi");
          return !/^TH_/.test(k) || !P || !P.moNV || P.moNV(k.replace(/^TH_/, "NV_"));
        };
        const cfgCTLM = () => CFG_CTLM || (CFG_CTLM = JSON.parse(fs.readFileSync(path.join("S:/", "data", "cfg_congtrinhlm.json"), "utf8")));
        const LM_BOT0 = BC_ID0 + 6e5, LM_TEN = ["Thiên Long Hội", "Cái Bang Phân Đà", "Thanh Long Môn", "Hắc Phong Trại", "Bạch Vân Các", "Kim Ưng Đường"];
        const LM_CT = ["TuNghiaDuong", "ThienHaLau", "TangKiemCac"], LM_LV = ["TuNghiaLevel", "ThienHaLauLevel", "TangKiemCacLevel"];
        const LM_NV = [[0, "Đánh thắng Giang Hồ"], [3, "Bắt cóc người chơi"], [4, "Vượt ải Cấm Địa"], [5, "Thách đấu người chơi"], [6, "Luận kiếm"]];
        const LM_CHAT = ["Chào huynh đệ!", "Hôm nay ai đốt lửa trại không?", "Nhớ đăng hương mỗi ngày nhé.", "Ta vừa qua thêm một ải Hắc Mộc Nhai.", "Có ai đi Đồng Nhân không?", "Bang ta sắp lên cấp rồi."];
        const lmCapTV = (lm) => Number(cfgCTLM().TuNghiaDuong.Value[lm.TuNghiaLevel | 0]) || 10;
        function lmVuKhi() {
          const h0 = db.user.HeroList.find((x) => x.HID === db.user.DoiHinh.ListRaTran.find((h) => h > 0));
          const vk = h0 && db.user.TrangBiList.find((t) => t.HID === h0.HID && /^VK_/.test(t.Name));
          return vk ? vk.Name : Object.keys(cfgTB()).find((k) => /^VK_/.test(k)) || "";
        }
        function lmTV(gid, cong) {
          const b = bcBot(gid);
          return { ID: gid, May: true, DisplayName: b.name, Vip: b.vip, CongHienLienMinh: cong, NhanVatDaiDien: b.nv[0] || "", VuKhi: lmVuKhi(), Online: true, KhiThe: 500 + gid % 997 * 3, NienThuItem: 0 };
        }
        function lmToi() {
          const g = db.user.Gamer, cn = db.user.LienMinhCaNhan, h0 = db.user.HeroList.find((x) => x.HID === db.user.DoiHinh.ListRaTran.find((h) => h > 0));
          return { ID: g.ID, DisplayName: g.DisplayName, Vip: g.Vip, CongHienLienMinh: cn.CongHienLienMinh, NhanVatDaiDien: h0 ? h0.Name : "", VuKhi: lmVuKhi(), Online: true, KhiThe: g.KhiThe || 0, NienThuItem: ((db.user.LMsv || {}).nt || {})[g.ID] || 0 };
        }
        function lmSapXep(lm) {
          const r = (x) => x.ID === lm.MinhChuID ? 0 : x.ID === lm.PhoMinhChuID ? 1 : 2;
          lm.ThanhVienList.sort((a, b) => r(a) - r(b) || b.CongHienLienMinh - a.CongHienLienMinh);
          return lm;
        }
        function lmBot(id) {
          const k = id - 101, rnd = lkRng(id * 7 + 3);
          const lm = {
            ID: id,
            May: true,
            DisplayName: LM_TEN[k],
            DiemCongHien: 0,
            TuNghiaLevel: 3 + Math.floor(rnd() * 8),
            ThienHaLauLevel: Math.floor(rnd() * 8),
            TangKiemCacLevel: 1 + Math.floor(rnd() * 6),
            DotLuaTraiTime: T0,
            DotLuaTraiCount: 0,
            ThongBao: "Chào mừng huynh đệ đến với " + LM_TEN[k] + "!",
            MinhChuID: 0,
            PhoMinhChuID: 0,
            NienThuItem: 0,
            ThanhVienList: [],
            XinGiaNhapList: []
          };
          const n = Math.min(lmCapTV(lm) - 2, 6 + Math.floor(rnd() * 6));
          for (let i = 0; i < n; i++) lm.ThanhVienList.push(lmTV(LM_BOT0 + id * 100 + i, 2e3 + Math.floor(rnd() * 3e4)));
          lm.MinhChuID = lm.ThanhVienList[0].ID;
          lm.PhoMinhChuID = lm.ThanhVienList[1].ID;
          lm.DiemCongHien = lm.ThanhVienList.reduce((a, x) => a + x.CongHienLienMinh, 0);
          return lmSapXep(lm);
        }
        const lmBotDs = () => [101, 102, 103, 104, 105, 106].map(lmBot);
        function lmChuKy() {
          const h = (/* @__PURE__ */ new Date()).getUTCHours(), n = ngayLuot(db.user), cu = String((db.user.LMsv || {}).ck || "").split("/"), k = h >= 18 ? 2 : h >= 12 ? 1 : 0;
          return n + "/" + (cu[0] !== n ? k : (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) === n ? Math.max(k, cu[1] | 0) : cu[1] | 0);
        }
        function lmNVMoi() {
          const g = db.user.Gamer;
          db.user.LienMinhCaNhan.NhiemVuList = LM_NV.map(([t, ten], i) => {
            const yc = 1 + Math.floor(Math.random() * 3);
            return { Id: i + 1, Gid: g.ID, NhiemVuNo: i, NhiemVuDesc: "", NhiemVuType: t, Count: 0, YeuCau: yc, ClientDesc: ten + " " + yc + " lần", Active: true, CongHienValue: 80 };
          });
        }
        function lmRec() {
          const u = db.user, g = u.Gamer;
          if (!u.LienMinhCaNhan) u.LienMinhCaNhan = { CongHien: 0, CongHienLienMinh: 0, NhiemVuList: [], RequestList: [], FreeCongHien: true };
          if (!u.LienMinhActivities) u.LienMinhActivities = { LienMinhID: 0, Contents: [] };
          if (u.LienMinh === void 0) u.LienMinh = null;
          const sv = u.LMsv || (u.LMsv = { ngay: "", ck: "", dt: {}, dtMot: {}, chat: [], lua: null });
          const ngay = ngayLuot(u), homNay = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), lm = u.LienMinh;
          if (sv.ngay !== ngay) {
            sv.ngay = ngay;
            sv.dt = {};
            u.LienMinhCaNhan.FreeCongHien = true;
            if (lm) {
              for (const x of lm.ThanhVienList) if (x.ID !== g.ID) {
                const c = 300 + 100 * Math.floor(Math.random() * 13);
                x.CongHienLienMinh += c;
                lm.DiemCongHien += c;
                ntNop(x.ID, 100 + 50 * Math.floor(Math.random() * 5));
              }
              if (lm.MinhChuID === g.ID && lm.XinGiaNhapList.length < 3) {
                const id = LM_BOT0 + 9e3 + Math.floor(Math.random() * 900);
                const b = bcBot(id);
                if (!lm.ThanhVienList.some((x) => x.ID === id)) lm.XinGiaNhapList.push({ ID: id, May: true, DisplayName: b.name, Vip: b.vip, Level: b.level });
              }
              lmLog("Các thành viên đã đăng hương, bang nhận thêm cống hiến.");
            }
          }
          if (lm && sv.ck !== lmChuKy()) {
            sv.ck = lmChuKy();
            lmNVMoi();
          }
          if (lm && lm.MinhChuID !== g.ID && lm.PhoMinhChuID !== g.ID) {
            const moc = Date.parse(homNay + "T20:00:00Z");
            if (Date.now() >= moc && Date.now() < moc + 10 * 6e4 && Date.parse(lm.DotLuaTraiTime + "Z") < moc) {
              lm.DotLuaTraiTime = gioLocal(moc);
              lm.DotLuaTraiCount += 1;
              lmLog("Bang chủ đốt lửa trại.");
            }
          }
          if (!globalThis.PB || !globalThis.PB.cua || globalThis.PB.cua("nienThu") && daRa("nienThu")) ntRec();
          if (lm) {
            const me = lm.ThanhVienList.find((x) => x.ID === g.ID);
            if (me) Object.assign(me, lmToi());
            lmSapXep(lm);
          }
          return u.LienMinh;
        }
        function lmLog(s) {
          const a = db.user.LienMinhActivities;
          a.LienMinhID = db.user.LienMinh ? db.user.LienMinh.ID : 0;
          a.Contents.unshift(gioLocal(Date.now()).slice(11, 16) + " " + s);
          a.Contents.length = Math.min(a.Contents.length, 30);
        }
        const lmUp = (extra = {}) => ({ ErrorCode: 0, LienMinh: db.user.LienMinh, LienMinhCaNhan: db.user.LienMinhCaNhan, LienMinhActivities: db.user.LienMinhActivities, Gamer: db.user.Gamer, DanhHieu: ttCapNhat(), ...extra });
        const lmQuyen = () => {
          const lm = db.user.LienMinh, id = db.user.Gamer.ID;
          return lm && (lm.MinhChuID === id || lm.PhoMinhChuID === id);
        };
        function lmNV(type) {
          const u = db.user;
          if (!u.LienMinh || !u.LienMinhCaNhan) return;
          for (const x of u.LienMinhCaNhan.NhiemVuList || []) if (x.Active && x.NhiemVuType === type && x.Count < x.YeuCau) x.Count += 1;
        }
        function lmCongHien(n) {
          const u = db.user, cn = u.LienMinhCaNhan;
          cn.CongHien += n;
          cn.CongHienLienMinh += n;
          if (u.LienMinh) {
            u.LienMinh.DiemCongHien += n;
            const me = u.LienMinh.ThanhVienList.find((x) => x.ID === u.Gamer.ID);
            if (me) me.CongHienLienMinh = cn.CongHienLienMinh;
          }
        }
        const lmActive = (lm) => lm && lm.DotLuaTraiCount >= 1 && (Date.now() - Date.parse(lm.DotLuaTraiTime + "Z")) / 6e4 < (cfgOT().ThoiGianDotLuaTrai || 10);
        function lmLua() {
          const u = db.user, g = u.Gamer, sv = u.LMsv, lm = u.LienMinh;
          if (!sv.lua || sv.lua.dot !== (lm && lm.DotLuaTraiTime)) sv.lua = { dot: lm && lm.DotLuaTraiTime, HeSoExp: 0, NextTimeThoiLuaFree: T0, NextTimeThoiLuaKNB: T0, NextTimeGetExp: T0, LuotThoiLuaKNB: 0, LuotThoiLuaFree: 0, ThamGia: false };
          const L = sv.lua;
          return {
            GID: g.ID,
            HeSoExp: L.HeSoExp,
            NextTimeThoiLuaFree: L.NextTimeThoiLuaFree,
            NextTimeThoiLuaKNB: L.NextTimeThoiLuaKNB,
            NextTimeGetExp: L.NextTimeGetExp,
            LuotThoiLuaKNB: L.LuotThoiLuaKNB,
            LuotThoiLuaFree: L.LuotThoiLuaFree,
            CostThoiLuaBac: g.Level * 1e4,
            CostThoiLuaVang: 3 * L.LuotThoiLuaKNB + 5,
            ThamGia: L.ThamGia
          };
        }
        const lmNgayLua = () => {
          const sv = db.user.LMsv, n = ngayLuot(db.user);
          if (!sv.luaN || sv.luaN.ngay !== n) sv.luaN = { ngay: n, dot: 0, nhip: 0 };
          return sv.luaN;
        };
        const LM_LUA_NHIP = () => 1 + Math.floor(((cfgOT().ThoiGianDotLuaTrai || 10) * 60 - 7) / (cfgOT().ThoiGianGetExpLuaTrai || 7));
        function lmExpLua() {
          const lm = db.user.LienMinh, L = db.user.LMsv && db.user.LMsv.lua, N = lmNgayLua(), g = db.user.Gamer;
          if (!lm || !L || !L.ThamGia || lm.DotLuaTraiCount < 1 || L.dot !== lm.DotLuaTraiTime) return 0;
          const b = (cfgOT().ThoiGianGetExpLuaTrai || 7) * 1e3, tat = Date.parse(lm.DotLuaTraiTime + "Z") + (cfgOT().ThoiGianDotLuaTrai || 10) * 6e4, sau = Date.parse(L.NextTimeGetExp + "Z"), den = Math.min(Date.now(), tat);
          if (den < sau) return 0;
          const n = 1 + Math.floor((den - sau) / b), k = Math.min(n, LM_LUA_NHIP() - N.nhip);
          L.NextTimeGetExp = gioLocal(sau + n * b);
          if (k <= 0) return 0;
          N.nhip += k;
          const exp = k * Math.floor(g.Level * 20 * (100 + L.HeSoExp) / 100);
          congExp(exp);
          return exp;
        }
        function lmGuiLua(ws, M, extra = {}) {
          db.save();
          send(ws, M, { ErrorCode: 0, ErrorMessage: null, LuaTrai: lmLua(), UpdateUserInfo: lmUp(), ...extra });
        }
        const NT_LENH = 3500, NT_MS = 15 * 6e4, NT_BOT_S = 6;
        const NT_POS = [19.7, 19.6, 3.1], NT_R = 3.3;
        function ntSv() {
          const sv = db.user.LMsv || (db.user.LMsv = {});
          if (!sv.nt) sv.nt = {};
          return sv;
        }
        function ntNop(id, n) {
          const lm = db.user.LienMinh;
          if (!lm || n <= 0) return;
          const sv = ntSv();
          lm.NienThuItem = (lm.NienThuItem || 0) + n;
          sv.nt[id] = (sv.nt[id] || 0) + n;
          const x = lm.ThanhVienList.find((t) => t.ID === id);
          if (x) x.NienThuItem = sv.nt[id];
        }
        function ntSoBot() {
          const lm = db.user.LienMinh;
          return lm ? Math.min(8, lm.ThanhVienList.filter((x) => x.ID !== db.user.Gamer.ID).length) : 0;
        }
        function ntData(b) {
          return b ? { CurHP: Math.max(0, b.CurHP), MaxHP: b.MaxHP, PosID: 0, TimeStart: b.TimeStart, SecretValue: b.SecretValue, TotalScore: b.TotalScore } : null;
        }
        function ntTick() {
          const sv = ntSv(), b = sv.ntb;
          if (!b) return null;
          const t = Math.min(Date.now(), b.het), n = ntSoBot();
          if (n > 0 && t > b.last) {
            const f = b.acc + (t - b.last) / 1e3 * n / NT_BOT_S, h = Math.floor(f);
            b.acc = f - h;
            b.CurHP -= h;
            b.TotalScore += h;
          }
          b.last = Math.max(b.last, t);
          return b;
        }
        const ntHet = (b) => b && (b.CurHP <= 0 || Date.now() >= b.het);
        function ntBatDau() {
          const lm = db.user.LienMinh, now = Date.now(), hp = 100 + 15 * lm.ThanhVienList.length;
          ntSv().ntb = { lm: lm.ID, MaxHP: hp, CurHP: hp, TimeStart: gioLocal(now), het: now + NT_MS, last: now, acc: 0, SecretValue: rInt(1e5, 999999), TotalScore: 0, me: 0, lastHit: 0 };
          lmLog("Niên Thú xuất hiện! Toàn bang mau ra thành công kích.");
        }
        function ntKet() {
          const sv = ntSv(), b = sv.ntb;
          sv.ntb = null;
          if (!b) return null;
          const tuan = lkTuan();
          if (!sv.ntTop || sv.ntTop.tuan !== tuan) sv.ntTop = { tuan, diem: 0 };
          sv.ntTop.diem = Math.max(sv.ntTop.diem, b.TotalScore);
          const giet = b.CurHP <= 0;
          lmLog(giet ? "Toàn bang đã hạ Niên Thú (" + b.TotalScore + " lần công kích)." : "Niên Thú đã bỏ đi.");
          if (!b.me) {
            db.save();
            return null;
          }
          const g = db.user.Gamer, k = Math.min(b.me, 200);
          const pt = [
            phatThuong("BAC", g.Level * 1e3 * (k + 10)),
            phatThuong("VANG", 10 + Math.floor(k / 2)),
            phatThuong("VP_BOI_DUONG_DAN", giet ? 10 : 4),
            phatThuong("VP_THAN_VUONG_TINH_HUYET", giet ? 3 : 1)
          ];
          lmCongHien(k * 2);
          db.save();
          return { ...ptResp(pt), UpdateUserInfo: { ...upAll(), ...lmUp() } };
        }
        function lkTuan() {
          const d = /* @__PURE__ */ new Date();
          d.setUTCHours(0, 0, 0, 0);
          d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7);
          return d.toISOString().slice(0, 10);
        }
        function ntTop() {
          const tuan = lkTuan(), sv = ntSv(), seed = Date.parse(tuan) / 864e5;
          const ds = lmBotDs().map((lm2) => {
            const r = lkRng(lm2.ID * 31 + seed);
            return [lm2.DisplayName, 150 + Math.floor(r() * 600)];
          });
          const lm = db.user.LienMinh;
          if (lm) {
            const d = sv.ntTop && sv.ntTop.tuan === tuan ? sv.ntTop.diem : 0;
            const i = ds.findIndex((x) => x[0] === lm.DisplayName);
            if (i >= 0) ds[i][1] = Math.max(ds[i][1], d);
            else ds.push([lm.DisplayName, d]);
          }
          return ds.sort((a, b) => b[1] - a[1]).slice(0, 10);
        }
        function ntTopThuong() {
          return [
            [["VANG", 500], ["VP_THAN_VUONG_TINH_HUYET", 20]],
            [["VANG", 300], ["VP_THAN_VUONG_TINH_HUYET", 12]],
            [["VANG", 200], ["VP_THAN_VUONG_TINH_HUYET", 8]],
            [["VANG", 100], ["VP_THAN_VUONG_TINH_HUYET", 5]],
            [["VANG", 50], ["VP_THAN_VUONG_TINH_HUYET", 3]]
          ].map((a) => ({ ErrorCode: 0, ErrorMessage: null, PhanThuongList: a.map(([n, c]) => ({ Name: n, Count: c, Level: 1, Loai: n === "VANG" ? 1 : 4, ID: 0, Hero: false, TyLe: 0 })), UpdateUserInfo: null }));
        }
        function ntDayTu(ws) {
          globalThis.__ntWs = ws || globalThis.__ntWs;
          globalThis.__ntPush = () => {
            const w = globalThis.__ntWs;
            if (!w || w.readyState !== 1) return;
            db.user = loadDb().user;
            const b0 = ntSv().ntb;
            if (!b0) return;
            const truoc = b0.TotalScore, b = ntTick();
            if (ntHet(b)) {
              const pt = ntKet();
              if (pt) send(w, "NotifyDanhNienThu", { ErrorCode: 0, ErrorMessage: null, NienThu: null, phanthuong: pt });
              else send(w, "NotifyUpdateNienThu", { ErrorCode: 0, ErrorMessage: null, NienThu: null });
              return;
            }
            if (b.TotalScore !== truoc) {
              db.save();
              if (b.dangDanh) send(w, "NotifyUpdateNienThu", { ErrorCode: 0, ErrorMessage: null, NienThu: ntData(b) });
            }
          };
          if (!globalThis.__ntTimer) globalThis.__ntTimer = setInterval(() => {
            try {
              globalThis.__ntPush && globalThis.__ntPush();
            } catch (e) {
              console.log("nt", e.message);
            }
          }, 1e4);
        }
        function ntRec() {
          const u = db.user, lm = u.LienMinh, sv = ntSv(), g = u.Gamer;
          if (u.ServerInfo) u.ServerInfo.PhanThuongTopNienThu = ntTopThuong();
          if (sv.ntb && (!lm || sv.ntb.lm !== lm.ID)) sv.ntb = null;
          if (sv.ntb) {
            ntTick();
            if (ntHet(sv.ntb)) ntKet();
          }
          if (!lm) return;
          for (const x of lm.ThanhVienList) x.NienThuItem = sv.nt[x.ID] || 0;
          const hom = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
          if (GM && lm.MinhChuID === g.ID && !sv.ntb && (lm.NienThuItem || 0) < NT_LENH && sv.ntGM !== hom) {
            sv.ntGM = hom;
            const bot = lm.ThanhVienList.find((x) => x.ID !== g.ID);
            ntNop(bot ? bot.ID : g.ID, NT_LENH - (lm.NienThuItem || 0));
          }
          const lenh = soVP("VatPhamTieuThuList", "VP_THAN_VUONG_LENH");
          if (lenh > 0) {
            truVP("VatPhamTieuThuList", "VP_THAN_VUONG_LENH", lenh);
            ntNop(g.ID, lenh);
          }
          if (lm.MinhChuID !== g.ID && !sv.ntb) {
            const ngay = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), moc = Date.parse(ngay + "T20:30:00Z");
            if (Date.now() >= moc && Date.now() < moc + NT_MS - 6e4 && sv.ntNgay !== ngay) {
              sv.ntNgay = ngay;
              ntBatDau();
            }
          }
        }
        function ntHandlers() {
          const vao = (ws, M) => {
            const b = ntSv().ntb;
            b.dangDanh = true;
            ntDayTu(ws);
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, NienThu: ntData(b), UpdateInfo: lmUp({ VatPhamTieuThuList: db.user.VatPhamTieuThuList }) });
          };
          const conSong = () => {
            const b = ntTick();
            if (b && ntHet(b)) {
              ntKet();
              return null;
            }
            return b;
          };
          return {
            RequestSummonNienThu(ws) {
              const M = "NotifySummonNienThu", lm = lmRec(), g = db.user.Gamer;
              if (!lm) return tbErr(ws, M, "Chưởng môn chưa vào bang.");
              if (lm.MinhChuID !== g.ID) return tbErr(ws, M, "Chỉ Bang chủ mới gọi được Niên Thú.");
              if (conSong()) return vao(ws, M);
              if ((lm.NienThuItem || 0) < NT_LENH) return tbErr(ws, M, "Bang chưa đủ " + NT_LENH + " Thần Vương Lệnh.");
              lm.NienThuItem -= NT_LENH;
              ntBatDau();
              vao(ws, M);
            },
            RequestThamGiaNienThu(ws) {
              const M = "NotifyThamGiaNienThu", lm = lmRec();
              if (!lm) return tbErr(ws, M, "Chưởng môn chưa vào bang.");
              if (!conSong()) {
                db.save();
                return tbErr(ws, M, "Niên Thú chưa xuất hiện. Bang chủ gọi khi đủ " + NT_LENH + " Thần Vương Lệnh" + (lm.MinhChuID === db.user.Gamer.ID ? "." : ", hoặc chờ 20h30 hằng ngày."));
              }
              vao(ws, M);
            },
            RequestDanhNienThu(ws, d) {
              const M = "NotifyDanhNienThu", sv = ntSv();
              lmRec();
              let b = sv.ntb;
              if (!b) return send(ws, M, { ErrorCode: 0, ErrorMessage: null, NienThu: null, phanthuong: null });
              ntTick();
              ntDayTu(ws);
              b.dangDanh = true;
              const now = Date.now();
              if (!ntHet(b) && now - b.lastHit >= 700) {
                b.lastHit = now;
                b.CurHP -= 1;
                b.TotalScore += 1;
                b.me += 1;
              }
              if (ntHet(b)) {
                const pt = ntKet();
                return send(ws, M, { ErrorCode: 0, ErrorMessage: null, NienThu: null, phanthuong: pt });
              }
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, NienThu: ntData(b), phanthuong: null });
            },
            RequestNopLenhBaiNienThu(ws, d) {
              const M = "NotifyNopLenhBaiNienThu", lm = lmRec();
              if (!lm) return tbErr(ws, M, "Chưởng môn chưa vào bang.");
              const it = db.user.VatPhamTieuThuList.find((x) => x.ID === ((d && d.ItemID) | 0)), q = Math.max(1, (d && d.Quantity) | 0);
              if (!it || (it.Quantity || 0) < q) return tbErr(ws, M, "Không đủ lệnh bài.");
              truVP("VatPhamTieuThuList", it.Name, q);
              ntNop(db.user.Gamer.ID, q);
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, UpdateInfo: lmUp({ VatPhamTieuThuList: db.user.VatPhamTieuThuList }) });
            },
            RequestGetTopNienThu(ws) {
              const t = ntTop();
              send(ws, "NotifyGetTopNienThu", { ErrorCode: 0, ErrorMessage: null, LienMinhList: t.map((x) => x[0]), LienMinhScore: t.map((x) => x[1]) });
            }
          };
        }
        const VIP_NAP = [0, 100, 200, 500, 1500, 5e3, 9e3, 19e3, 36e3, 59e3, 95e3, 17e4, 3e5, 51e4, 85e4, 17e5];
        const NAP_GOI = 1e3;
        function napKnb(n) {
          const g = db.user.Gamer, pt = [];
          g.Vang += n;
          for (const k of ["KnbDaNap", "DiemThuongNap", "NapHangNgay"]) g[k] = (g[k] || 0) + n;
          g.DiemTichLuyNap = (g.DiemTichLuyNap || 0) + n * 10;
          let v = 0;
          for (let i = 0; i < VIP_NAP.length; i++) if (g.KnbDaNap >= VIP_NAP[i]) v = i;
          g.Vip = Math.max(g.Vip || 0, v);
          pt.push({ Name: "VANG", Count: n, Level: 1, Loai: 1, ID: 0, Hero: false, TyLe: 0 });
          if (!(g.GhiChu || "").includes("NapKNBLanDau;")) {
            g.GhiChu = (g.GhiChu || "") + "NapKNBLanDau;";
            for (const it of cfgOT().ThuongNapKnbLanDau || []) pt.push(phatTuCfg(it));
          }
          ttCapNhat();
          db.save();
          return pt.filter(Boolean);
        }
        function napGui(ws, n) {
          const pt = napKnb(n);
          send(ws, "NotifyPaymentConfirm", {
            ErrorCode: 0,
            ErrorMessage: null,
            RealMoneyCount: n,
            KnbCount: n,
            OrderID: "OFF" + Date.now(),
            PhanThuong: { ErrorCode: 0, ErrorMessage: null, PhanThuongList: pt, UpdateUserInfo: { ...upAll(), DanhHieu: db.user.DanhHieu } }
          });
        }
        function napHandlers() {
          return {
            RequestNhanThuongDailyKNB(ws) {
              napGui(ws, NAP_GOI);
            },
            RequestKichHoatGiftCode(ws, d) {
              const M = "NotifyKichHoatGiftCode", m = /^(?:NAP)?(\d{1,7})$/i.exec(String(d && d.Giftcode || "").trim());
              if (!m || +m[1] < 1) return tbErr(ws, M, "Mã không hợp lệ. Gõ NAP kèm số KNB, ví dụ NAP5000.");
              const pt = napKnb(+m[1]);
              send(ws, M, ptResp(pt));
            }
          };
        }
        const BCH_DOT = 30 * 6e4, BCH_TICK = 1e4, BCH_DOBEN = 1500;
        const BCH_CONG = [[32.15, 0.2, 8.7], [0, 0.2, 19.2], [-32.35, 0.2, 8.7]], BCH_TUONG = [[32.15, 8.54, 0.6], [0, 8.43, 8.85], [-32.35, 8.7, 0.71]];
        const bchCfg = () => cfgOT().BangChien || {};
        const bchDotHT = () => Math.floor(Date.now() / BCH_DOT) * BCH_DOT;
        const bchHetGio = (k) => k + (bchCfg().ThoiGianDienRa || 29) * 6e4;
        const bchTenLM = (id) => id >= 101 && id <= 106 ? LM_TEN[id - 101] : db.user.LienMinh && db.user.LienMinh.ID === id ? db.user.LienMinh.DisplayName : "";
        function bchSv() {
          const u = db.user;
          let sv = u.BCHsv;
          if (!sv || !Array.isArray(sv.thanh)) sv = u.BCHsv = { thanh: [101, 102, 103, 104, 105, 106, 0, 0].map((id) => ({ lm: id, tuan: 0 })), dot: null };
          return sv;
        }
        function bchChu(lmId) {
          if (!lmId) return "";
          const lm = lmId === (db.user.LienMinh || {}).ID ? db.user.LienMinh : lmId >= 101 && lmId <= 106 ? lmBot(lmId) : null;
          const c = lm && lm.ThanhVienList.find((x) => x.ID === lm.MinhChuID);
          return c ? c.DisplayName : "";
        }
        function bchDot() {
          const sv = bchSv(), k = bchDotHT();
          let kq = null;
          if (sv.dot && sv.dot.k !== k) {
            bchTick(sv.dot, bchHetGio(sv.dot.k));
            kq = bchChot(sv.dot);
            sv.dot = null;
          }
          if (!sv.dot) sv.dot = { k, vao: -1, gates: [BCH_DOBEN, BCH_DOBEN, BCH_DOBEN], dmg: {}, last: Date.now(), thu: 0, lastCong: 0, lastThuong: 0, xong: false, pos: null };
          return { d: sv.dot, kq };
        }
        function bchCongLM(i) {
          const sv = bchSv(), chu = sv.thanh[i].lm, me = (db.user.LienMinh || {}).ID;
          return [101, 102, 103, 104, 105, 106].filter((x) => x !== chu && x !== me).sort((a, b) => (a * 7 + i * 13) % 11 - (b * 7 + i * 13) % 11).slice(0, 2);
        }
        function bchTick(d, den = Date.now()) {
          if (d.vao < 0 || d.xong) return;
          const t = Math.min(den, bchHetGio(d.k)), lms = bchCongLM(d.vao);
          while (d.last + BCH_TICK <= t && !d.xong) {
            d.last += BCH_TICK;
            const r = lkRng(Math.floor(d.last / 1e3));
            for (const id of lms) {
              const g = Math.floor(r() * 3);
              if (d.gates[g] <= 0) continue;
              let dm = 6 + Math.floor(r() * 6);
              if (d.thu === g + 1) dm = Math.floor(dm / 2);
              dm = Math.min(dm, d.gates[g]);
              d.gates[g] -= dm;
              d.dmg[id] = (d.dmg[id] || 0) + dm;
            }
            if (d.gates.every((x) => x <= 0)) d.xong = true;
          }
          if (t >= bchHetGio(d.k)) d.xong = true;
        }
        function bchChot(d) {
          if (d.vao < 0 || d.chot) return null;
          d.chot = true;
          const sv = bchSv(), th = sv.thanh[d.vao], top = Object.entries(d.dmg).sort((a, b) => b[1] - a[1])[0], me = (db.user.LienMinh || {}).ID || -1;
          const truoc = th.lm;
          if (top && top[1] > 0 && (d.gates.every((x) => x <= 0) || !th.lm)) {
            th.lm = +top[0];
            th.tuan = bchTuan();
          }
          const ten = bchCfg().ListThanhChien ? bchCfg().ListThanhChien[d.vao] : "thành";
          const ok = th.lm === me;
          const msg = ok ? truoc === me ? "Bang ta đã giữ vững " + ten + "." : "Bang ta đã chiếm được " + ten + "!" : th.lm !== truoc ? bchTenLM(th.lm) + " đã chiếm " + ten + "." : (bchTenLM(th.lm) || "Thành") + " vẫn giữ " + ten + ".";
          if (ok && truoc !== me) lmLog("Bang chiếm được " + ten + " trong Bang chiến.");
          return { ThanhCong: ok, ResultMessage: msg };
        }
        function bchTuan() {
          return Math.floor((Date.now() / 864e5 + 3) / 7);
        }
        function bchThanh(i) {
          const sv = bchSv(), th = sv.thanh[i], d = sv.dot, dang = d && d.vao === i && !d.xong;
          const g = d && d.vao === i ? d.gates : [BCH_DOBEN, BCH_DOBEN, BCH_DOBEN];
          return {
            ID: i + 1,
            ThanhIdx: i,
            LienMinhID: th.lm,
            LienMinhServerID: th.lm ? 1 : 0,
            LMName: bchTenLM(th.lm),
            BangChu: bchChu(th.lm),
            TuanChiemDuoc: th.tuan || 0,
            CumServerID: 0,
            CongThanh1: Math.max(0, g[0]),
            CongThanh2: Math.max(0, g[1]),
            CongThanh3: Math.max(0, g[2]),
            DefBuffMau: 10,
            DangCongThanh: dang ? 1 : 0
          };
        }
        const bchInfo = () => ({ ListThanh: [0, 1, 2, 3, 4, 5, 6, 7].map(bchThanh), TimeBatDau: gioLocal(bchDotHT()) });
        function bchNguoi(gid, lid, def, pos, extra = {}) {
          const me = gid === db.user.Gamer.ID, b = me ? null : bcBot(gid), t = me ? lmToi() : null, nv = me ? t.NhanVatDaiDien : b.nv[0];
          return {
            GID: gid,
            LID: lid,
            SID: 1,
            Level: me ? db.user.Gamer.Level : b.level,
            Ava: nv || "",
            Ten: me ? db.user.Gamer.DisplayName : b.name,
            BTen: bchTenLM(lid),
            BoPhap: "",
            NoiCong: "",
            VuKhi: me ? t.VuKhi : lmVuKhi(),
            Costume: nv || "",
            X: pos[0],
            Y: pos[1],
            Z: pos[2],
            Damage: 0,
            Def: def ? 1 : 0,
            LastTimeDenCongThanh: T0,
            LastTimeGetPhanThuong: T0,
            TimeHoiSinh: T0,
            ...extra
          };
        }
        function bchBots(i, nhip = 0) {
          const sv = bchSv(), chu = sv.thanh[i].lm, me = db.user.LienMinh, ds = [];
          const tv = (lid) => (me && lid === me.ID ? me.ThanhVienList.filter((x) => x.ID !== db.user.Gamer.ID) : lid >= 101 && lid <= 106 ? lmBot(lid).ThanhVienList : []).slice(0, 5);
          tv(chu).forEach((x, k) => {
            const p = BCH_TUONG[k % 3];
            ds.push(bchNguoi(x.ID, chu, true, [p[0] + (k - 2) * 1.2, p[1], p[2]]));
          });
          for (const lid of bchCongLM(i)) tv(lid).forEach((x, k) => {
            const p = BCH_CONG[(k + lid) % 3], r = lkRng(x.ID + nhip);
            ds.push(bchNguoi(x.ID, lid, false, [p[0] + (r() - 0.5) * 8, p[1], p[2] + 3 + r() * 8]));
          });
          return ds;
        }
        function bchTop(d) {
          const me = (db.user.LienMinh || {}).ID || 0, ds = Object.entries(d ? d.dmg : {}).sort((a, b) => b[1] - a[1]);
          const o = (e) => e ? { LienMinhID: +e[0], LienMinhSID: 1, LienMinhName: bchTenLM(+e[0]), DoBen: e[1] } : { LienMinhID: 0, LienMinhSID: 0, LienMinhName: "", DoBen: 0 };
          return { LMTop1: o(ds[0]), LMTop2: o(ds[1]), LMTop3: o(ds[2]), LMPlayer: o([me, d && d.dmg[me] || 0]), LMDamage: d && d.dmg[me] || 0 };
        }
        function bchToi(d) {
          const sv = bchSv(), me = (db.user.LienMinh || {}).ID || 0, def = d.vao >= 0 && sv.thanh[d.vao].lm === me && me > 0;
          const pos = d.pos || (def ? [0, 0.2, -15] : [(Math.random() - 0.5) * 6, 0.2, 30 + Math.random() * 4]);
          return bchNguoi(db.user.Gamer.ID, me, def, pos, { Damage: d.dmg[me] || 0, LastTimeDenCongThanh: d.lastCong ? gioLocal(d.lastCong) : T0, LastTimeGetPhanThuong: d.lastThuong ? gioLocal(d.lastThuong) : T0 });
        }
        function bchVaoResp(d, pt = null) {
          const t = bchTop(d);
          return { ErrorCode: 0, ErrorMessage: null, ThanhChienObj: bchThanh(d.vao), Player: bchToi(d), ListNguoiChoi: bchBots(d.vao), LMTop1: t.LMTop1, LMTop2: t.LMTop2, LMTop3: t.LMTop3, LMPlayer: t.LMPlayer, PhanThuong: pt };
        }
        function bchKetThuc(ws, kq) {
          if (kq) send(ws, "NotifyBangChienKetThuc", { ErrorCode: 0, ErrorMessage: null, BangChienInfo: { ErrorCode: 0, ErrorMessage: null, ...bchInfo() }, ResultMessage: kq.ResultMessage, ThanhCong: kq.ThanhCong });
        }
        function bchHen(ws) {
          clearTimeout(globalThis.__bchHen);
          const d = bchSv().dot;
          if (!d || d.vao < 0) return;
          const ms = Math.max(1e3, (d.xong ? Date.now() + 1500 : bchHetGio(d.k)) - Date.now());
          globalThis.__bchHen = setTimeout(() => {
            try {
              if (ws.readyState !== 1) return;
              db.user = loadDb().user;
              const sv = bchSv(), x = sv.dot;
              if (!x) return;
              bchTick(x);
              const kq = bchChot(x);
              db.save();
              bchKetThuc(ws, kq);
            } catch (e) {
              console.log("bch", e.message);
            }
          }, ms);
        }
        const bchInt = (d, k) => {
          if (Array.isArray(d)) d = d[0];
          if (d && typeof d === "object") d = d[k] !== void 0 ? d[k] : Object.values(d)[0];
          return d | 0;
        };
        function bchPT(d, list, diem) {
          const t = bchTop(d);
          return {
            ErrorCode: 0,
            ErrorMessage: null,
            Player: bchToi(d),
            PhanThuong: { ...ptResp(list), UpdateUserInfo: { ...upAll(), ...lmUp() } },
            DiemCongHien: diem,
            Thanh: bchThanh(d.vao),
            LMTop1: t.LMTop1,
            LMTop2: t.LMTop2,
            LMTop3: t.LMTop3,
            LMDamage: t.LMDamage
          };
        }
        function bchHandlers() {
          const vao = () => {
            lmRec();
            const { d, kq } = bchDot();
            bchTick(d);
            return { d, kq };
          };
          return {
            RequestBangChienGetInfo(ws) {
              const { d, kq } = vao();
              db.save();
              send(ws, "NotifyBangChienGetInfo", { ErrorCode: 0, ErrorMessage: null, ...bchInfo() });
              bchKetThuc(ws, kq);
            },
            RequestBangChienVaoThanh(ws, x) {
              const M = "NotifyBangChienVaoThanh", i = (x && x.ThanhIdx) | 0;
              const { d } = vao();
              if (!db.user.LienMinh) return tbErr(ws, M, "Chưởng môn cần vào bang trước khi tham gia Bang chiến.");
              if (i < 0 || i > 7) return tbErr(ws, M, "Thành không tồn tại.");
              if (d.vao >= 0 && d.vao !== i) return tbErr(ws, M, "Đợt này chưởng môn đã vào " + (bchCfg().ListThanhChien || [])[d.vao] + ", không vào thành khác được.");
              if (d.xong && d.vao === i) return tbErr(ws, M, "Đợt công thành này đã kết thúc. Chờ đợt sau.");
              if (d.vao < 0) {
                d.vao = i;
                d.last = Date.now();
              }
              if (!d.pos) {
                const p = bchToi(d);
                d.pos = [p.X, p.Y, p.Z];
              }
              db.save();
              bchHen(ws);
              send(ws, M, bchVaoResp(d));
            },
            RequestBangChienRoiThanh(ws) {
              const { d } = vao();
              d.thu = 0;
              db.save();
              if (d.vao < 0) return tbErr(ws, "NotifyBangChienRoiThanh", "Chưa vào thành.");
              send(ws, "NotifyBangChienRoiThanh", bchVaoResp(d));
            },
            RequestBangChienDenCongThanh(ws, x) {
              const M = "NotifyBangChienDenCongThanh", { d } = vao();
              if (d.vao < 0) return tbErr(ws, M, "Chưa vào thành.");
              const gt = (x && x.Gate) | 0;
              d.thu = gt > 0 ? gt : 0;
              if (gt > 0) d.lastCong = Date.now();
              db.save();
              send(ws, M, bchVaoResp(d));
            },
            RequestBangChienCongThanh(ws, x) {
              const M = "NotifyBangChienCongThanh", { d, kq } = vao();
              const gate = Math.min(3, Math.max(1, (x && x.Gate) | 0)), g = db.user.Gamer, me = db.user.LienMinh ? db.user.LienMinh.ID : 0;
              if (d.vao < 0) return tbErr(ws, M, "Chưa vào thành.");
              if (d.xong) {
                db.save();
                bchHen(ws);
                return tbErr(ws, M, "Đợt công thành đã kết thúc.");
              }
              const sv = bchSv(), chu = sv.thanh[d.vao].lm;
              if (chu === me) return tbErr(ws, M, "Bang ta đang giữ thành này, hãy lên tường thủ thành.");
              if (Date.now() - d.lastCong < ((bchCfg().ThoiGianCongThanh || 20) - 1) * 1e3) return tbErr(ws, M, "Chưởng môn đang hồi sức, chờ giây lát.");
              d.lastCong = Date.now();
              const thu = bchBots(d.vao).filter((p) => p.Def === 1), dich = thu.length ? thu[(gate - 1) % thu.length] : null;
              let win = true, battle = null;
              if (dich) {
                const r = bcDanh(bcBot(dich.GID));
                win = r.win;
                battle = r.replay;
              }
              const dm = win ? Math.min(d.gates[gate - 1], 100 + g.Level * 2) : 0;
              d.gates[gate - 1] -= dm;
              if (dm) d.dmg[me] = (d.dmg[me] || 0) + dm;
              if (d.gates.every((v) => v <= 0)) d.xong = true;
              const diem = Math.floor(dm / 10);
              if (diem) lmCongHien(diem);
              const pt = [phatThuong("BAC", g.Level * (win ? 800 : 200))];
              db.save();
              bchHen(ws);
              const t = bchTop(d);
              send(ws, M, {
                ErrorCode: 0,
                ErrorMessage: null,
                Thanh: bchThanh(d.vao),
                Battle: battle,
                Damage: dm,
                GID: g.ID,
                Gate: gate,
                LMPlayer: t.LMPlayer,
                LMTop1: t.LMTop1,
                LMTop2: t.LMTop2,
                LMTop3: t.LMTop3,
                Player: bchToi(d),
                PhanThuong: bchPT(d, pt, diem),
                Enemy: dich
              });
            },
            RequestBangChienGetPhanThuongThuThanh(ws, x) {
              const M = "NotifyBangChienGetPhanThuongThuThanh", { d } = vao(), g = db.user.Gamer;
              if (d.vao < 0) return tbErr(ws, M, "Chưa vào thành.");
              if (Date.now() - d.lastThuong < ((bchCfg().ThoiGianGetPhanThuong || 20) - 1) * 1e3) return tbErr(ws, M, "Chưa đến lúc nhận thưởng thủ thành.");
              d.lastThuong = Date.now();
              lmCongHien(20);
              const pt = [phatThuong("BAC", g.Level * 500)];
              db.save();
              send(ws, M, bchPT(d, pt, 20));
            },
            RequestBangChienOtherUser(ws, x) {
              const { d, kq } = vao();
              const i = d.vao >= 0 ? d.vao : Math.min(7, Math.max(0, bchInt(x, "thanhIdx")));
              db.save();
              if (d.xong) bchHen(ws);
              const t = bchTop(d);
              send(ws, "NotifyBangChienListUserMove", { ErrorCode: 0, ErrorMessage: null, ListOtherPlayer: bchBots(i, Math.floor(Date.now() / 6e3)), Thanh: bchThanh(i), LMTop1: t.LMTop1, LMTop2: t.LMTop2, LMTop3: t.LMTop3, LMDamage: t.LMDamage });
            },
            RequestBangChienUserMove(ws, x) {
              const sv = db.user.BCHsv, d = sv && sv.dot;
              if (!d || d.vao < 0) return;
              const a = Array.isArray(x) ? x : x && typeof x === "object" ? Object.values(x) : null;
              if (a && a.length >= 4) {
                d.pos = [+a[1], +a[2], +a[3]];
                db.save();
              }
            }
          };
        }
        function tlnHandlers() {
          const idxOf = (d) => d && Number.isInteger(+d.Idx) ? +d.Idx : -1;
          return {
            RequestNhanThuongTichLuyNap(ws, d) {
              const M = "NotifyNhanThuongTichLuyNap", g = db.user.Gamer, i = idxOf(d), moc = tlnMoc().thang[i];
              if (!moc) return tbErr(ws, M, "Mốc thưởng không hợp lệ.");
              if ((g.TichLuyNapFlag || 0) >> i & 1) return tbErr(ws, M, "Đã nhận phần thưởng này.");
              if ((g.DiemTichLuyNap || 0) < moc[0]) return tbErr(ws, M, "Chưa đủ điểm tích lũy nạp.");
              g.TichLuyNapFlag = (g.TichLuyNapFlag || 0) | 1 << i;
              const pt = moc[1].map(phatTuCfg);
              db.save();
              send(ws, M, ptResp(pt));
            },
            RequestNhanThuongTichLuyTieu(ws, d) {
              const M = "NotifyNhanThuongTichLuyTieu", g = db.user.Gamer, i = idxOf(d), moc = tlnMoc().tieu[i];
              if (!moc) return tbErr(ws, M, "Mốc thưởng không hợp lệ.");
              if ((g.TichLuyTieuFlag || 0) >> i & 1) return tbErr(ws, M, "Đã nhận phần thưởng này.");
              if ((g.DiemTichLuyTieu || 0) < moc[0]) return tbErr(ws, M, "Chưa tiêu đủ KNB.");
              g.TichLuyTieuFlag = (g.TichLuyTieuFlag || 0) | 1 << i;
              const pt = moc[1].map(phatTuCfg);
              db.save();
              send(ws, M, ptResp(pt));
            },
            RequestNhanThuongNapHangNgay(ws, d) {
              const M = "NotifyNhanThuongNapHangNgay", g = db.user.Gamer, i = idxOf(d), moc = tlnMoc().ngay[i], co = "TichNapHangNgay" + i + ";";
              if (!moc) return tbErr(ws, M, "Mốc thưởng không hợp lệ.");
              if ((g.GhiChuTrongNgay || "").includes(co)) return tbErr(ws, M, "Hôm nay đã nhận phần thưởng này.");
              if ((g.NapHangNgay || 0) < moc[0]) return tbErr(ws, M, "Hôm nay nạp chưa đủ.");
              g.GhiChuTrongNgay = (g.GhiChuTrongNgay || "") + co;
              const pt = moc[1].map(phatTuCfg);
              db.save();
              send(ws, M, ptResp(pt));
            }
          };
        }
        const LD_LOAI = ["THONG_KINH_THAO", "HUYET_BO_DE", "HAC_LINH_CHI", "THIEN_SON_TUYET_LIEN"], LD_SL = [5, 10, 15, 20], LD_TW = [40, 30, 20, 10];
        const LD_LON = 4 * 36e5, LD_NHANH = 10, LD_CAOCAP = 100, LD_TAMTHAO = 10, LD_HAT_NGAY = 10, LD_TROM_PHI = (n) => n < 5 ? 0 : n < 10 ? 2 : n < 15 ? 8 : -1;
        const ldHash = (...a) => {
          let h = 2166136261;
          for (const c of a.join("|")) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
          h ^= h >>> 16;
          h = Math.imul(h, 2246822507);
          h ^= h >>> 13;
          h = Math.imul(h, 3266489909);
          h ^= h >>> 16;
          return (h >>> 0) / 4294967296;
        };
        function ldRec() {
          const u = db.user, li = u.LinhDuocInfo || (u.LinhDuocInfo = {}), g = u.Gamer, ngay = ngayLuot(u);
          if (!Array.isArray(li.LinhDuocLandList) || !li.LinhDuocLandList.length) li.LinhDuocLandList = [1, 2, 3, 4, 5, 6].map((i) => ({ ID: i, CurLinhDuoc: 0, StartGrowTime: gioLocal(0), Quantity: 0, GID: g.ID, ServerID: 1 }));
          li.LinhDuocAnTromList = li.LinhDuocAnTromList || [];
          li.LinhDuocActivity = li.LinhDuocActivity || [];
          const sv = u.LDsv || (u.LDsv = { ngay, trom: {}, da: {}, cur: 0 });
          if (sv.ngay !== ngay) {
            sv.ngay = ngay;
            sv.trom = {};
            li.DailySeedCount = 0;
            li.StealCount = 0;
            li.LinhDuocAnTromList = [];
          }
          if (!li.LinhDuocAnTromList.length) ldDsTrom(li, Math.floor(ldHash(ngay) * 1e3));
          if (!(g.CurSeed >= 0 && g.CurSeed <= 3)) g.CurSeed = 0;
          for (const d of li.LinhDuocLandList) {
            if (!(d.Quantity > 0)) continue;
            const t0 = Date.parse(d.StartGrowTime + "Z"), k = d.ID + "@" + d.StartGrowTime;
            if (Date.now() - t0 < LD_LON + 36e5 || sv.da[k]) continue;
            sv.da[k] = 1;
            const r = ldHash(k), b = bcBot(BC_ID0 + 7e5 + Math.floor(r * 50));
            if (r < 0.35) {
              const n = Math.min(d.Quantity - 1, 1 + Math.floor(ldHash(k, "n") * 3));
              d.Quantity -= n;
              li.LinhDuocActivity.unshift(b.name + ";" + n);
            } else if (r < 0.55) li.LinhDuocActivity.unshift(b.name + ";0");
          }
          li.LinhDuocActivity = li.LinhDuocActivity.slice(0, 20);
          for (const k of Object.keys(sv.da)) if (Date.now() - Date.parse(k.split("@")[1] + "Z") > 7 * 864e5) delete sv.da[k];
          return li;
        }
        function ldDsTrom(li, k) {
          li.LinhDuocAnTromList = Array.from({ length: 8 }, (_, i) => {
            const b = bcBot(BC_ID0 + 6e5 + k + i);
            return { ServerID: 1, DisplayName: b.name, LandID: 0, Avatar: b.nv[0], Gid: b.id };
          });
        }
        const ldUp = () => ({ ...upAll(), LinhDuocInfo: db.user.LinhDuocInfo });
        function ldBot(gid) {
          const b = bcBot(gid), sv = db.user.LDsv, tr = sv.trom[gid] || {};
          const lands = [1, 2, 3, 4, 5, 6].map((i) => {
            const r = ldHash(gid, sv.ngay, i), loai = r < 0.4 ? 0 : r < 0.7 ? 1 : r < 0.9 ? 2 : 3, ky = Math.floor(Date.now() / 6 / 36e5) * 6 * 36e5, t0 = ky - ldHash(gid, ky, i, "t") * 6 * 36e5;
            return { ID: i, CurLinhDuoc: loai, StartGrowTime: gioLocal(t0), Quantity: LD_SL[loai] - (tr[i] || 0), GID: gid, ServerID: 1 };
          });
          return { b, data: { StealCount: db.user.LinhDuocInfo.StealCount || 0, DailySeedCount: 0, LinhDuocLandList: lands, LinhDuocAnTromList: [], LinhDuocActivity: [] } };
        }
        const HN_VIP = [4, 6, 8, 10, 12, 14, 18, 22, 26, 30, 30, 34, 34, 34];
        const hnMax = (vip) => vip >= 3 && vip <= 16 ? HN_VIP[vip - 3] : 1;
        const HN_TRUNG = 20, HN_TRUOT = 5;
        function hnHandlers() {
          return {
            RequestHuaNguyen(ws, d) {
              const M = "NotifyHuaNguyen", g = db.user.Gamer;
              d = d || {};
              const hero = db.user.HeroList.find((x) => x.HID === (d.DeTuID | 0));
              if (!CFG_NV) cfgNV("");
              const cf = hero && CFG_NV[hero.Name];
              if (!cf || cf.Hang < 3 || !cf.HuaNguyen) return tbErr(ws, M, "Nhân vật được chọn phải từ hạng Giáp trở lên");
              if (!(db.user.DanhSon || []).some((x) => x.DanhSonIdx === 0 && (x.Qua || x.VuotAi >= 3))) return tbErr(ws, M, "Phá xong cấm địa đầu tiên mới hứa nguyện được");
              if (globalThis.PB && globalThis.PB.moNV && !globalThis.PB.moNV(cf.HuaNguyen)) return tbErr(ws, M, "Đệ tử hữu duyên với người này chưa ra mắt");
              const dem = g.HuaNguyenCount | 0;
              if (dem >= hnMax(g.Vip | 0)) return tbErr(ws, M, "Đã hết số lần hứa nguyện trong ngày");
              if (dem > 0 && !truVP("VatPhamTieuThuList", "VP_HUA_NGUYEN", 1)) return tbErr(ws, M, "Không có Hứa Nguyện Bảo Điệp");
              g.HuaNguyenCount = dem + 1;
              const idx = Math.floor(Math.random() * 10), trung = idx < 3;
              const pt = phatThuong(trung ? cf.HuaNguyen : hero.Name, trung ? HN_TRUNG : HN_TRUOT);
              log("== HuaNguyen", hero.Name, "->", cf.HuaNguyen, "o", idx, trung ? "TRUNG" : "truot");
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, KetQuaIdx: idx, phanthuong: ptResp([pt]) });
            }
          };
        }
        function ldHandlers() {
          const thuong = (list) => ({ ErrorCode: 0, ErrorMessage: null, PhanThuongList: list.filter(Boolean) });
          return {
            RequestGetGamerLinhDuoc(ws) {
              ldRec();
              db.save();
              send(ws, "NotifyGetGamerLinhDuoc", { ErrorCode: 0, ErrorMessage: null, updateData: ldUp() });
            },
            RequestChonHatGiong(ws) {
              const M = "NotifyChonHatGiong", li = ldRec(), g = db.user.Gamer;
              if ((li.DailySeedCount || 0) >= LD_HAT_NGAY) return tbErr(ws, M, "Hôm nay đã hết lượt lấy hạt giống.");
              if ((g.Vang || 0) < LD_TAMTHAO) return tbErr(ws, M, "Không đủ " + LD_TAMTHAO + " KNB.");
              g.Vang -= LD_TAMTHAO;
              let r = Math.random() * 100, t = 0;
              while (r >= LD_TW[t]) {
                r -= LD_TW[t];
                t++;
              }
              g.CurSeed = t;
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, HatGiongType: t, updateInfo: ldUp() });
            },
            RequestLayHatGiong(ws, d) {
              const M = "NotifyLayHatGiong", li = ldRec(), g = db.user.Gamer;
              if (d && d.isCaoCap) {
                if ((g.Vang || 0) < LD_CAOCAP) return tbErr(ws, M, "Không đủ " + LD_CAOCAP + " KNB.");
                g.Vang -= LD_CAOCAP;
                phatThuong("VP_SEED_" + LD_LOAI[3], 1);
              } else {
                if ((li.DailySeedCount || 0) >= LD_HAT_NGAY) return tbErr(ws, M, "Hôm nay đã hết lượt lấy hạt giống.");
                phatThuong("VP_SEED_" + LD_LOAI[g.CurSeed], 1);
                li.DailySeedCount = (li.DailySeedCount || 0) + 1;
                g.CurSeed = 0;
              }
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateInfo: ldUp() });
            },
            RequestTrongCay(ws, d) {
              const M = "NotifyTrongCay", li = ldRec(), x = d && d.data || {}, loai = +x.CurLinhDuoc, dat = li.LinhDuocLandList.find((l) => l.ID === +x.ID);
              if (!dat) return tbErr(ws, M, "Ô đất không hợp lệ.");
              if (dat.Quantity > 0) return tbErr(ws, M, "Ô đất này đã trồng cây.");
              if (!(loai >= 0 && loai <= 3)) return tbErr(ws, M, "Chưởng môn hãy chọn hạt giống.");
              if (!truVP("VatPhamTieuThuList", "VP_SEED_" + LD_LOAI[loai], 1)) return tbErr(ws, M, "Không có hạt giống này. Hãy Tầm Thảo để lấy hạt.");
              Object.assign(dat, { CurLinhDuoc: loai, StartGrowTime: gioLocal(Date.now()), Quantity: LD_SL[loai], GID: db.user.Gamer.ID, ServerID: 1 });
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateInfo: ldUp() });
            },
            RequestThuHoach(ws, d) {
              const M = "NotifyThuHoach", li = ldRec(), g = db.user.Gamer, dat = li.LinhDuocLandList.find((l) => l.ID === +(d && d.landID));
              if (!dat || !(dat.Quantity > 0)) return tbErr(ws, M, "Ô đất này chưa trồng cây.");
              if (Date.now() - Date.parse(dat.StartGrowTime + "Z") < LD_LON) {
                if ((g.Vang || 0) < LD_NHANH) return tbErr(ws, M, "Không đủ " + LD_NHANH + " KNB.");
                g.Vang -= LD_NHANH;
              }
              const pt = [phatThuong("VP_NGUYEN_KHI_DAN", dat.Quantity)];
              Object.assign(dat, { Quantity: 0, StartGrowTime: gioLocal(0) });
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, phanthuong: thuong(pt), updateInfo: ldUp() });
            },
            RequestGetAnTromList(ws) {
              const li = ldRec();
              ldDsTrom(li, Math.floor(Math.random() * 1e3));
              db.save();
              send(ws, "NotifyGetAnTromList", { ErrorCode: 0, ErrorMessage: null, updateData: ldUp() });
            },
            RequestGetLinhDuocInfo(ws, d) {
              const M = "NotifyGetLinhDuocInfo", gid = +(d && d.gid);
              ldRec();
              if (!(gid >= BC_ID0)) return tbErr(ws, M, "Không tìm thấy vườn này.");
              db.user.LDsv.cur = gid;
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, linhDuocData: ldBot(gid).data });
            },
            RequestAnTrom(ws, d) {
              const M = "NotifyAnTrom", li = ldRec(), g = db.user.Gamer, sv = db.user.LDsv, gid = sv.cur;
              if (!gid) return tbErr(ws, M, "Hãy chọn vườn để trộm.");
              const { b, data } = ldBot(gid), dat = data.LinhDuocLandList.find((l) => l.ID === +(d && d.landID)), tr = sv.trom[gid] || (sv.trom[gid] = {});
              if (!dat) return tbErr(ws, M, "Ô đất không hợp lệ.");
              if (Date.now() - Date.parse(dat.StartGrowTime + "Z") < LD_LON) return tbErr(ws, M, "Linh dược chưa chín, chưa trộm được.");
              if (dat.ID in tr) return tbErr(ws, M, "Chưởng môn đã trộm cây này rồi.");
              const phi = LD_TROM_PHI(li.StealCount || 0);
              if (phi < 0) return tbErr(ws, M, "Hôm nay đã hết lượt trộm.");
              if ((g.Vang || 0) < phi) return tbErr(ws, M, "Không đủ " + phi + " KNB.");
              g.Vang -= phi;
              li.StealCount = (li.StealCount || 0) + 1;
              const r = bcDanh(b);
              let pt = [];
              if (r.win) {
                const n = Math.max(1, Math.round(dat.Quantity * 0.3));
                tr[dat.ID] = n;
                pt = [phatThuong("VP_NGUYEN_KHI_DAN", n)];
              } else tr[dat.ID] = 0;
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, phanthuong: thuong(pt), updateInfo: ldUp(), battle: r.replay });
            }
          };
        }
        const PET_TEN = { PET_CUU_VI_HO: "Cửu Vĩ Hồ", PET_HUYEN_VU: "Huyền Vũ", PET_KY_LAN: "Kỳ Lân", PET_PHUONG_HOANG: "Phượng Hoàng", PET_THAN_LONG: "Thần Long", PET_THIEN_LANG: "Thiên Lang" };
        const PET_PHAM = ["Phổ thông", "Ưu tú", "Trác việt", "Huyền thoại", "Truyền thuyết"];
        const PET_SKILLS = ["VC_PET_PHU_QUANG_LUOC_ANH", "VC_PET_CUU_CHUYEN_LY_HON", "VC_PET_HUYET_NHIEM_HONG_TRAN", "VC_PET_PHI_TAN_THIEN_HOA", "VC_PET_TIEU_DAO_VO_ANH", "VC_PET_HU_COT_THUC_TAM", "VC_PET_THOAI_BO_PHAN_YEN"];
        const PET_GOC = { PET_KY_LAN: [0, 1], PET_PHUONG_HOANG: [2, 3], PET_THAN_LONG: [1, 2], PET_HUYEN_VU: [3, 0], PET_THIEN_LANG: [5, 5], PET_CUU_VI_HO: [4, 4] };
        const PET_TL_PHAM = [60, 25, 10, 4, 1];
        const PET_SKILL_GOC = 0.6;
        const PET_HESO = [40, 60];
        const PET_Q_KHOI_DAU = 1;
        const TTD_MAX_NGAY = 19;
        const PET_DIEM_TT = [1e3, 3e3, 6e3, 8e3, 15e3], PET_DIEM_TP = [10, 70, 350, 1800, 9e3], PET_TP_BONUS = [[-1, 1], [-5, 5], [-20, 20], [-50, 50], [-200, 199]];
        const petTong = (p) => {
          const g = +p.growRate || 0, q = Math.max(0, Math.min(4, p.Quality | 0));
          return (p.level || 1) * [10 + Math.trunc(10 * g), 20 + Math.trunc(20 * g), 40 + Math.trunc(40 * g), 80 + Math.trunc(70 * g), 150 + Math.trunc(100 * g)][q] + (p.DiemThonPhe | 0);
        };
        function petChiSo(p) {
          const T = petTong(p), t = p.petType | 0, a = Math.trunc(T * (p.heso1 | 0) / 100), b = Math.trunc(T * (p.heso2 | 0) / 100);
          return [t <= 2 ? a : 0, t === 5 ? a : t === 1 || t === 3 ? b : 0, 8 * (t === 0 ? b : t === 3 || t === 4 ? a : 0), 8 * (t === 2 || t === 4 || t === 5 ? b : 0)];
        }
        const petDS = () => db.user.ListThanThu || (db.user.ListThanThu = []);
        const petDangDung = () => {
          const id = db.user.Gamer.curThanThu;
          return id > 0 ? petDS().find((p) => p.ID === id) || null : null;
        };
        function petMoi(codename, q, coDinh) {
          const L = petDS(), id = L.reduce((m, p2) => Math.max(m, p2.ID | 0), 0) + 1, goc = PET_GOC[codename] || [rInt(0, 5), rInt(0, 6)];
          const p = {
            ID: id,
            GID: db.user.Gamer.ID,
            codename,
            skill: PET_SKILLS[coDinh || Math.random() < PET_SKILL_GOC ? goc[1] : rInt(0, 6)],
            heso1: coDinh ? 50 : rInt(...PET_HESO),
            heso2: coDinh ? 50 : rInt(...PET_HESO),
            petType: goc[0],
            growRate: 0,
            level: 1,
            curExp: 0,
            maxExp: 100,
            Quality: Math.max(0, Math.min(4, q | 0)),
            DiemThonPhe: 0
          };
          L.push(p);
          if (!petDangDung()) db.user.Gamer.curThanThu = id;
          log("== Than thu moi", codename, PET_PHAM[p.Quality], "type", p.petType, p.skill, p.heso1 + "/" + p.heso2);
          return p;
        }
        const petPT = (p) => ({ Name: p.codename, Count: 1, Level: p.Quality, Loai: 16, ID: p.ID, Hero: false, TyLe: 0 });
        function thanThuStats(me) {
          const p = petDangDung();
          if (!p) return;
          const [cong, thu, hp, mp] = petChiSo(p), q = p.Quality | 0;
          const pct = {
            VC_PET_PHU_QUANG_LUOC_ANH: ["thu", 10 + 3 * q],
            VC_PET_CUU_CHUYEN_LY_HON: ["cong", 10 + 2.5 * q],
            VC_PET_HUYET_NHIEM_HONG_TRAN: ["hp", 10 + 2.5 * q],
            VC_PET_PHI_TAN_THIEN_HOA: ["mp", 10 + 3 * q],
            VC_PET_TIEU_DAO_VO_ANH: ["ne", 10]
          }[p.skill];
          for (const u of me) {
            u.Ngoai += cong;
            u.ThanPhap += thu;
            u.Menh += hp / 8;
            u.Noi += mp / 8;
            if (pct) {
              u.TbPs = u.TbPs || {};
              u.TbPs[pct[0]] = (u.TbPs[pct[0]] || 0) + pct[1];
            }
          }
          log("== than thu ra tran", p.codename, "cong/thu/hp/mp", cong, thu, hp, mp, pct ? pct.join(" +") + "%" : "");
        }
        const ttUp = () => ({ ...upAll(), ListThanThu: petDS() });
        const gcDem = (key) => {
          const m = (db.user.Gamer.GhiChuTrongNgay || "").match(new RegExp(key + "(\\d+);"));
          return m ? +m[1] : 0;
        };
        const gcDat = (key, n) => {
          const G = db.user.Gamer;
          G.GhiChuTrongNgay = (G.GhiChuTrongNgay || "").replace(new RegExp(key + "\\d+;", "g"), "") + key + n + ";";
        };
        const ttdGia = () => {
          const j = gcDem("ThanThuDao"), si = db.user.ServerInfo || {}, free = si.ThanThuFreeIslands ?? 3, step = si.ThanThuIslandStep || 10;
          return j > free ? (j - free + 1) * step : 0;
        };
        const ttdGiaAuto = () => {
          const i = gcDem("AutoBatThu"), step = (db.user.ServerInfo || {}).ThanThuAutoStep || 10;
          return i ? i * step : step;
        };
        const ttdChan = (W, x, y, dx, dy) => {
          const w = W[x + "" + y];
          return !!w && !!(dx === 1 ? w[3] : dx === -1 ? w[2] : dy === 1 ? w[0] : w[1]);
        };
        function ttdAI(m, P, W) {
          const ok = (dx, dy) => !ttdChan(W, m.x, m.y, dx, dy) && !ttdChan(W, m.x + dx, m.y + dy, -dx, -dy);
          const doc = () => {
            if (P.y < m.y) {
              if (ok(0, -1)) {
                m.y--;
                return true;
              }
            } else if (P.y > m.y && ok(0, 1)) {
              m.y++;
              return true;
            }
            return false;
          };
          const ngang = () => {
            if (P.x < m.x) {
              if (ok(-1, 0)) {
                m.x--;
                return true;
              }
            } else if (P.x > m.x && ok(1, 0)) {
              m.x++;
              return true;
            }
            return false;
          };
          const [A, B] = /Doc$/.test(m.c) ? [doc, ngang] : [ngang, doc];
          let num = m.c[3] === "2" ? 2 : 1;
          if (num === 1) {
            if (!A()) B();
            return;
          }
          for (let i = 0; i < num; i++) if (A()) {
            num--;
            i--;
          }
          for (let j = 0; j < num; j++) {
            if (B()) {
              num--;
              j--;
            }
            for (let k = 0; k < num; k++) if (A()) {
              num--;
              k--;
            }
          }
        }
        function ttdGiai(goal, px, W, mobs0) {
          const key = (P, ms) => P.x + "" + P.y + "|" + ms.map((m) => m.x + "" + m.y + m.c).join(",");
          let lop = [{ P: { x: px, y: 1 }, ms: mobs0.map((m) => ({ ...m })) }];
          const da = /* @__PURE__ */ new Set([key(lop[0].P, lop[0].ms)]);
          for (let d = 0; d < 40 && lop.length && da.size < 3e4; d++) {
            const sau = [];
            for (const s of lop) {
              if (s.P.x === goal && s.P.y === 6) return d + 1;
              for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) {
                const P = { x: s.P.x + dx, y: s.P.y + dy };
                if (P.x < 1 || P.x > 6 || P.y < 1 || P.y > 6 || ttdChan(W, s.P.x, s.P.y, dx, dy) || ttdChan(W, P.x, P.y, -dx, -dy)) continue;
                let ms = s.ms.map((m) => ({ ...m }));
                for (const m of ms) if (m.c !== "Trap") ttdAI(m, P, W);
                if (ms.some((m) => m.x === P.x && m.y === P.y)) continue;
                const bo = /* @__PURE__ */ new Set();
                for (const a of ms) {
                  if (a.c === "Trap") continue;
                  for (const b of ms) {
                    if (b.c === "Trap" || a === b || a.x !== b.x || a.y !== b.y || bo.has(a) || bo.has(b)) continue;
                    bo.add(a.c.includes("1") ? a : b);
                  }
                }
                ms = ms.filter((m) => !bo.has(m));
                const k = key(P, ms);
                if (da.has(k)) continue;
                da.add(k);
                sau.push({ P, ms });
              }
            }
            lop = sau;
          }
          return -1;
        }
        function ttdTaoMap() {
          for (let lan = 0; lan < 400; lan++) {
            const goal = rInt(1, 6), px2 = rInt(1, 6), W = {}, mobs = [], chiem = /* @__PURE__ */ new Set([px2 + "1"]);
            for (let i = rInt(4, 10); i > 0; i--) {
              const x = rInt(1, 6), y = rInt(1, 6), len = Math.random() < 0.5, x2 = x + (len ? 0 : 1), y2 = y + (len ? 1 : 0);
              if (x2 > 6 || y2 > 6) continue;
              const a = W[x + "" + y] || (W[x + "" + y] = [0, 0, 0, 0]), b = W[x2 + "" + y2] || (W[x2 + "" + y2] = [0, 0, 0, 0]);
              if (len) {
                a[0] = 1;
                b[1] = 1;
              } else {
                a[3] = 1;
                b[2] = 1;
              }
            }
            const dat = (c, y0, y1) => {
              for (let t = 0; t < 30; t++) {
                const x = rInt(1, 6), y = rInt(y0, y1);
                if (!chiem.has(x + "" + y) && !(x === goal && y === 6)) {
                  chiem.add(x + "" + y);
                  mobs.push({ x, y, c });
                  return;
                }
              }
            };
            for (let i = rInt(1, 3); i > 0; i--) dat(Math.random() < 0.7 ? Math.random() < 0.5 ? "Mob1Doc" : "Mob1Ngang" : Math.random() < 0.5 ? "Mob2Doc" : "Mob2Ngang", 3, 6);
            if (Math.random() < 0.5) dat("Trap", 2, 5);
            const n = ttdGiai(goal, px2, W, mobs);
            if (n >= 6) return { _wallList: Object.keys(W).length ? Object.entries(W).map(([k, w]) => k + w.join("")) : ["110000"], _mobList: [px2 + "1Player", ...mobs.map((m) => m.x + "" + m.y + m.c)], Goal: goal, buoc: n };
          }
          const px = rInt(1, 6);
          return { _wallList: ["110000"], _mobList: [px + "1Player"], Goal: rInt(1, 6), buoc: 0 };
        }
        function ttHandlers() {
          const M_BAT = "NotifyBatThanThu";
          const argId = (d) => +(Array.isArray(d) ? d[0] : d && typeof d === "object" ? d.id ?? d.ID ?? d.Id ?? 0 : d) | 0;
          const batPet = (ws) => {
            const codes = Object.keys(PET_TEN), pham = chonTrongSo([0, 1, 2, 3, 4], (i) => PET_TL_PHAM[i]);
            const p = petMoi(codes[rInt(0, codes.length - 1)], pham, false);
            db.user.TTDsv = { active: false };
            db.save();
            send(ws, M_BAT, { ErrorCode: 0, ErrorMessage: null, newPetId: p.ID, updateInfo: { ErrorCode: 0, Gamer: db.user.Gamer, ListThanThu: petDS() } });
          };
          return {
            // Nut Bat dau / Luot moi: tru KNB theo so dao da mo trong ngay, tra map (chuoi JSON) + Gamer
            RequestGetThanThuDao(ws) {
              const M = "NotifyGetThanThuDao", g = db.user.Gamer, j = gcDem("ThanThuDao"), gia = ttdGia();
              if (j >= TTD_MAX_NGAY) return tbErr(ws, M, "Hôm nay đã thám hiểm " + TTD_MAX_NGAY + " đảo, ngày mai hãy quay lại");
              if ((g.Vang || 0) < gia) return tbErr(ws, M, "Không đủ " + gia + " KNB để mở đảo mới");
              g.Vang -= gia;
              gcDat("ThanThuDao", j + 1);
              const { buoc, ...map } = ttdTaoMap();
              db.user.TTDsv = { map, active: true };
              db.save();
              log("== Than Thu Dao", j + 1, "gia", gia, "buoc giai", buoc, JSON.stringify(map));
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, thanthudaoInfo: JSON.stringify(map), updateUserinfo: { ErrorCode: 0, Gamer: g } });
            },
            // Ra toi cua dao (client tu kiem tra duong di, server khong co duong di nen chi kiem tra dao dang mo)
            RequestBatThanThu(ws) {
              if (!(db.user.TTDsv && db.user.TTDsv.active)) return tbErr(ws, M_BAT, "Chưa mở đảo Thần Thú");
              batPet(ws);
            },
            // Tu dong: bo qua me cung, tru KNB (10, 10, 20, 30... theo so lan trong ngay)
            RequestAutoResolveThanThuDao(ws) {
              const g = db.user.Gamer, gia = ttdGiaAuto();
              if (!(db.user.TTDsv && db.user.TTDsv.active)) return tbErr(ws, M_BAT, "Chưa mở đảo Thần Thú");
              if ((g.Vang || 0) < gia) return tbErr(ws, M_BAT, "Không đủ " + gia + " KNB");
              g.Vang -= gia;
              gcDat("AutoBatThu", gcDem("AutoBatThu") + 1);
              log("== Than Thu Dao tu dong, gia", gia);
              batPet(ws);
            },
            // Chon than thu dau tien (client moi ScreenSelectTheFirstPet): {Name}
            RequestSetThanThu(ws, d) {
              const M = "NotifySetThanThu", ten = String(d && (d.Name || d.name) || "");
              if (!PET_TEN[ten]) return tbErr(ws, M, "Không có thần thú này");
              if (petDS().length) return tbErr(ws, M, "Chưởng môn đã có thần thú");
              const p = petMoi(ten, PET_Q_KHOI_DAU, true);
              db.user.Gamer.curThanThu = p.ID;
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, UpdateInfo: { ErrorCode: 0, Gamer: db.user.Gamer, ListThanThu: petDS() } });
            },
            RequestDoiThanThu(ws, d) {
              const M = "NotifyDoiThanThu", p = petDS().find((x) => x.ID === argId(d));
              if (!p) return tbErr(ws, M, "Không có thần thú này");
              db.user.Gamer.curThanThu = p.ID;
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateInfo: { ErrorCode: 0, Gamer: db.user.Gamer, ListThanThu: petDS() } });
            },
            // Truong thanh: growRate += 50 / DiemTruongThanh(pham), ton NguyenKhiDanTruongThanh Nguyen khi dan + BacTruongThanh bac
            RequestTruongThanhThanThu(ws, d) {
              const M = "NotifyTruongThanhThanThu", p = petDS().find((x) => x.ID === argId(d)), o = cfgOT(), g = db.user.Gamer;
              const nkd = o.NguyenKhiDanTruongThanh ?? 50, bac = o.BacTruongThanh ?? 5e7;
              if (!p) return tbErr(ws, M, "Không có thần thú này");
              if ((+p.growRate || 0) >= 1) return tbErr(ws, M, "Thần thú đã trưởng thành tối đa");
              if (soVP("VatPhamTieuThuList", "VP_NGUYEN_KHI_DAN") < nkd) return tbErr(ws, M, "Cần " + nkd + " Nguyên Khí Đan");
              if ((g.Bac || 0) < bac) return tbErr(ws, M, "Không đủ bạc");
              truVP("VatPhamTieuThuList", "VP_NGUYEN_KHI_DAN", nkd);
              g.Bac -= bac;
              p.growRate = Math.min(1, Math.round(((+p.growRate || 0) + 50 / PET_DIEM_TT[p.Quality | 0]) * 1e6) / 1e6);
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateInfo: ttUp() });
            },
            // Nang pham: 4 than thu cung pham + Thu hon; ti le = 75 - 5Q + thuHon * 16 / 4^Q (%). That bai: mat nguyen lieu (GUESS)
            RequestNangPhamThanThu(ws, d) {
              d = d || {};
              const M = "NotifyNangPhamThanThu", L = petDS(), g = db.user.Gamer, p = L.find((x) => x.ID === (d.MainThanThu | 0));
              if (!p) return tbErr(ws, M, "Không có thần thú này");
              const q = p.Quality | 0;
              if (q >= 4) return tbErr(ws, M, "Thần thú đã đạt phẩm cao nhất");
              const ids = [d.thanthu1, d.thanthu2, d.thanthu3, d.thanthu4].map((x) => x | 0), an = ids.map((id) => L.find((x) => x.ID === id));
              if (new Set(ids).size !== 4 || an.some((x) => !x || x === p)) return tbErr(ws, M, "Cần chọn đủ 4 thần thú khác để tiến hóa");
              if (an.some((x) => (x.Quality | 0) !== q)) return tbErr(ws, M, "Thần thú nguyên liệu phải cùng phẩm");
              if (an.some((x) => x.ID === g.curThanThu)) return tbErr(ws, M, "Không dùng thần thú đang xuất chiến làm nguyên liệu");
              const th = Math.max(0, d.thuHonCount | 0);
              if (soVP("VatPhamTieuThuList", "VP_THU_HON") < th) return tbErr(ws, M, "Không đủ Thú Hồn");
              if (th) truVP("VatPhamTieuThuList", "VP_THU_HON", th);
              for (const x of an) L.splice(L.indexOf(x), 1);
              const tile = Math.min(100, 75 - q * 5 + th * 16 / Math.pow(4, q)), ok = Math.random() * 100 < tile;
              if (ok) {
                p.Quality = q + 1;
                p.growRate = 0;
              }
              if (!petDangDung()) g.curThanThu = p.ID;
              log("== Nang pham than thu", p.codename, q, "->", p.Quality, "tile", tile, ok);
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, success: ok, updateInfo: ttUp() });
            },
            // Thon phe: {ThanThuChinh, ThanThuThonPhe, CaoCap}. Thuong: Bac; cao cap: KNB, diem x1.5; ca hai: Nguyen khi dan. Cong them diem ngau nhien theo pham (GUESS server ap dung)
            RequestThonPheThanThu(ws, d) {
              d = d || {};
              const M = "NotifyThonPheThanThu", L = petDS(), g = db.user.Gamer, o = cfgOT();
              const p = L.find((x) => x.ID === (d.ThanThuChinh | 0)), v = L.find((x) => x.ID === (d.ThanThuThonPhe | 0));
              if (!p || !v) return tbErr(ws, M, "Không có thần thú này");
              if (v === p) return tbErr(ws, M, "Không thể tự thôn phệ");
              if (v.ID === g.curThanThu) return tbErr(ws, M, "Không thôn phệ thần thú đang xuất chiến");
              const vq = Math.max(0, Math.min(4, v.Quality | 0)), cp = PET_DIEM_TP[vq], cao = !!d.CaoCap;
              const nkd = cp * (o.NKDThonPhe ?? 5), bac = cao ? 0 : cp * (o.BacThonPhe ?? 5e7), knb = cao ? cp * (o.KNBThonPhe ?? 5) : 0;
              if (soVP("VatPhamTieuThuList", "VP_NGUYEN_KHI_DAN") < nkd) return tbErr(ws, M, "Cần " + nkd + " Nguyên Khí Đan");
              if ((g.Bac || 0) < bac) return tbErr(ws, M, "Không đủ bạc");
              if ((g.Vang || 0) < knb) return tbErr(ws, M, "Không đủ " + knb + " KNB");
              truVP("VatPhamTieuThuList", "VP_NGUYEN_KHI_DAN", nkd);
              g.Bac -= bac;
              g.Vang -= knb;
              const diem = (cao ? Math.trunc(1.5 * cp) : cp) + rInt(...PET_TP_BONUS[vq]);
              p.DiemThonPhe = Math.max(0, (p.DiemThonPhe | 0) + diem);
              L.splice(L.indexOf(v), 1);
              log("== Thon phe than thu", p.codename, "+", diem, cao ? "cao cap" : "thuong");
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateInfo: ttUp() });
            },
            // Truyen cong: than thu chinh nhan pham/truong thanh/cap/diem thon phe cua than thu nguon, giu ten/he/he so/vo cong; nguon bi mat (GUESS)
            RequestTruyenCongThanThu(ws, d) {
              d = d || {};
              const M = "NotifyTruyenCongThanThu", L = petDS(), g = db.user.Gamer;
              const p = L.find((x) => x.ID === (d.ThanThuChinh | 0)), s = L.find((x) => x.ID === (d.ThanThuThonPhe | 0));
              if (!p || !s) return tbErr(ws, M, "Không có thần thú này");
              if (s === p) return tbErr(ws, M, "Chọn thần thú khác để truyền công");
              for (const k of ["growRate", "level", "curExp", "maxExp", "Quality", "DiemThonPhe"]) p[k] = s[k];
              L.splice(L.indexOf(s), 1);
              if (g.curThanThu === s.ID || !petDangDung()) g.curThanThu = p.ID;
              log("== Truyen cong than thu", s.codename, "->", p.codename);
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateInfo: ttUp() });
            }
          };
        }
        function gmHandlers() {
          const ten = (c, o) => o && o.TenHienThi || c;
          const ngua = () => Object.keys(cfgOT().ThuCuoiConfig || {});
          return {
            GmApi(_ws, d) {
              const cb = d && d.cb || (() => {
              }), g = db.user.Gamer;
              try {
                if (d.op === "catalog") return cb({
                  vp: Object.entries(cfgVP()).map(([c, o]) => [c, ten(c, o)]),
                  tb: Object.entries(cfgTB()).map(([c, o]) => [c, ten(c, o) + " (hạng " + (o.Hang || "?") + ")"]),
                  vc: Object.entries(cfgVC()).map(([c, o]) => [c, ten(c, o) + " (hạng " + (o.Hang || "?") + ")"]),
                  nv: (cfgNV(""), Object.entries(CFG_NV)).map(([c, o]) => [c, ten(c, o) + " (hạng " + (o.Hang || "?") + ")"]),
                  mvc: (mvcNgauNhien(), MVC_DS || []).map((c) => [c, ten(c, cfgVC()[c.replace(/^MVC_/, "VC_")]) + " (mảnh)"]),
                  mtb: Object.entries(cfgTB()).map(([c, o]) => ["M" + c, ten(c, o) + " (mảnh, hạng " + (o.Hang || "?") + ", ghép cần " + ghepCan(c) + ")"]),
                  // ma manh trang bi = 'M' + ma trang bi
                  ngua: ngua().map((c) => [c, c.replace(/^NGUA_/, "").toLowerCase().replace(/_/g, " ")]),
                  pet: Object.entries(PET_TEN).flatMap(([c, t]) => PET_PHAM.map((ph, q) => [c + "#" + q, t + " (" + ph + ")"]))
                  // ma PET_X#pham
                });
                if (d.op === "tao") {
                  db.save();
                  return cb({ ok: true, acc: ACC });
                }
                if (d.op === "bdnhan") {
                  const x = d.n | 0;
                  if (![1, 10, 100].includes(x)) return cb({ err: "Chỉ nhận 1, 10 hoặc 100" });
                  db.user.BoiDuongNhan = x;
                  db.save();
                  return cb({ ok: true, n: x });
                }
                if (d.op === "info") return cb({ acc: ACC, gm: !!GM, BoiDuongNhan: db.user.BoiDuongNhan || 1, Level: g.Level, Vip: g.Vip, Vang: g.Vang, Bac: g.Bac, HeroCount: db.user.HeroList.length });
                if (d.op === "mail") {
                  const L = db.user.MailList || (db.user.MailList = []), it = (d.items || []).map((x) => {
                    const nm = String(x.code || x.Name) === "KNB" ? "VANG" : String(x.code || x.Name);
                    return { Name: nm, Count: Math.max(1, x.n | 0 || 1), Level: Math.max(1, x.level | 0 || 1), Loai: loaiPT(nm), ID: 0, Hero: false, TyLe: 0 };
                  });
                  if (!it.length) return cb({ err: "Thư cần ít nhất 1 vật phẩm" });
                  L.unshift({ Id: L.reduce((m, x) => Math.max(m, x.Id | 0), 0) + 1, GID: 0, Type: 0, Status: 0, Content: JSON.stringify({ Msg: String(d.msg || "Quà từ GM"), ListPT: it }), RemoveTime: gioLocal(Date.now() + 7 * 864e5) });
                  if (L.length > 50) L.length = 50;
                  db.save();
                  if (d.live) send(d.live, "NotifyRefreshMail", { ErrorCode: 0, ErrorMessage: null, MailList: L });
                  return cb({ ok: true, mail: L[0].Id });
                }
                if (d.op !== "add") return cb({ err: "op lạ" });
                const code = String(d.code || "").trim(), n = Math.max(1, Math.min(1e9, Math.floor(+d.n || 1))), lv = Math.max(1, Math.min(400, Math.floor(+d.level || 1)));
                let pt = [];
                if (d.kind === "detu") {
                  if (!(cfgNV(""), CFG_NV)[code]) return cb({ err: "Không có đệ tử " + code });
                  for (let i = 0; i < Math.min(n, 10); i++) {
                    const h = themDeTu(code);
                    if (!GM && lv > 1) {
                      h.Level = Math.min(lv, nvMaxLv());
                      chiSo(h);
                    }
                  }
                  pt = [{ Name: code, Count: 1, Level: 1, Loai: 5, ID: 0, Hero: true, TyLe: 0 }];
                } else if (d.kind === "exp") {
                  congExp(n);
                } else if (d.kind === "vip") {
                  g.Vip = Math.max(0, Math.min(15, n));
                } else if (/^NGUA_/.test(code)) pt = [phatTuCfg({ Name: code, Count: n, Level: 1, Loai: 15 })];
                else if (/^PET_/.test(code)) {
                  const [c, q] = code.split("#");
                  if (!PET_TEN[c]) return cb({ err: "Không có thần thú " + c });
                  pt = [phatTuCfg({ Name: c, Count: Math.min(n, 10), Level: Math.max(0, Math.min(4, q | 0)), Loai: 16 })];
                } else if (code === "KNB") pt = [phatThuong("VANG", n)];
                else {
                  const x = phatThuong(code, n, lv);
                  if (!x) return cb({ err: "Mã không hợp lệ: " + code });
                  pt = [x];
                }
                db.save();
                if (d.live) send(d.live, "NotifyKichHoatGiftCode", ptResp(pt.filter(Boolean)));
                cb({ ok: true, pt: pt.filter(Boolean), Level: g.Level, Vip: g.Vip, Vang: g.Vang, Bac: g.Bac, live: !!d.live });
              } catch (e) {
                cb({ err: String(e.message || e) });
              }
            }
          };
        }
        const lmChu = (x) => typeof x === "string" ? x.normalize("NFC").replace(/\s+/g, " ").trim() : "", lmTenSai = (t) => t.length < 2 || t.length > 16 ? "Tên bang từ 2 đến 16 ký tự" : !/^[\p{L}\p{N} ]*$/u.test(t) ? "Tên bang chỉ gồm chữ, số và dấu cách" : LM_TEN.some((x) => x.normalize("NFC").toLowerCase() === t.toLowerCase()) ? "Tên bang đã có người dùng" : "";
        function lmHandlers() {
          const E = (ws, M, s) => tbErr(ws, M, s), N = (M) => (ws, s) => tbErr(ws, M, s);
          return {
            RequestUpdateLienMinhData(ws) {
              lmRec();
              db.save();
              send(ws, "NotifyUpdateLienMinhData", { ErrorCode: 0, ErrorMessage: null, updateUserInfo: lmUp() });
            },
            RequestLapLienMinh(ws, d) {
              const M = "NotifyLapLienMinh", u = db.user, g = u.Gamer, ten = lmChu(d && d.DisplayName);
              lmRec();
              if (u.LienMinh) return E(ws, M, "Chưởng môn đã có bang hội");
              {
                const sai = lmTenSai(ten);
                if (sai) return E(ws, M, sai);
              }
              if (g.Vang < 500) return E(ws, M, "Không đủ 500 vàng");
              g.Vang -= 500;
              const lm = {
                ID: 900,
                DisplayName: ten,
                DiemCongHien: 0,
                TuNghiaLevel: 0,
                ThienHaLauLevel: 0,
                TangKiemCacLevel: 0,
                DotLuaTraiTime: T0,
                DotLuaTraiCount: 0,
                ThongBao: "Bang chủ chưa viết thông báo.",
                MinhChuID: g.ID,
                PhoMinhChuID: 0,
                NienThuItem: 0,
                ThanhVienList: [],
                XinGiaNhapList: []
              };
              u.LienMinhCaNhan.CongHienLienMinh = 0;
              u.LienMinh = lm;
              lm.ThanhVienList.push(lmToi());
              for (let i = 0; i < 4; i++) {
                const b = bcBot(LM_BOT0 + 9e3 + i);
                lm.XinGiaNhapList.push({ ID: b.id, May: true, DisplayName: b.name, Vip: b.vip, Level: b.level });
              }
              u.LienMinhCaNhan.RequestList = [];
              u.Gamer.LastTimeJoinLienMinh = gioLocal(Date.now());
              lmRec();
              lmLog(g.DisplayName + " lập bang " + ten + ".");
              db.save();
              log("== Lap bang", ten);
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, UpdateInfo: lmUp() });
            },
            RequestSearchLienMinh(ws, d) {
              const q = bbKhongDau(d && d.TenLienMinh || "");
              send(ws, "NotifySearchLienMinh", { ErrorCode: 0, ErrorMessage: null, LienMinhList: lmBotDs().filter((x) => bbKhongDau(x.DisplayName).includes(q)) });
            },
            RequestGetTopLienMinh(ws) {
              const own = lmRec(), ds = lmBotDs().concat(own && own.ID === 900 ? [own] : []).sort((a, b) => b.DiemCongHien - a.DiemCongHien);
              send(ws, "NotifyGetTopLienMinh", { ErrorCode: 0, ErrorMessage: null, TopLienMinh: ds });
            },
            RequestGetThongTinLienMinh(ws, d) {
              const M = "NotifyGetThongTinLienMinh", id = (d && d.LienMinhID) | 0, own = lmRec();
              const lm = own && own.ID === id ? own : id >= 101 && id <= 106 ? lmBot(id) : null;
              if (!lm) return E(ws, M, "Không tìm thấy bang");
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, LienMinh: lm, ThanhVienNameList: [] });
            },
            RequestGiaNhapLienMinh(ws, d) {
              const M = "NotifyGiaNhapLienMinh", u = db.user, g = u.Gamer, id = (d && d.LienMinhID) | 0;
              lmRec();
              if (u.LienMinh) return E(ws, M, "Chưởng môn đã có bang hội");
              if (!(id >= 101 && id <= 106)) return E(ws, M, "Không tìm thấy bang");
              const lm = lmBot(id);
              if (lm.ThanhVienList.length >= lmCapTV(lm)) return E(ws, M, "Bang đã đủ thành viên");
              u.LienMinhCaNhan.CongHienLienMinh = 0;
              u.LienMinh = lm;
              lm.ThanhVienList.push(lmToi());
              u.LienMinhCaNhan.RequestList = [];
              g.LastTimeJoinLienMinh = gioLocal(Date.now());
              u.LMsv.chat = [];
              u.LienMinhActivities = { LienMinhID: id, Contents: [] };
              lmRec();
              lmLog(g.DisplayName + " gia nhập bang.");
              db.save();
              log("== Vao bang", lm.DisplayName);
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, LienMinhID: id });
              const up = lmUp();
              setTimeout(() => {
                try {
                  send(ws, "NotifyUpdateLienMinhData", { ErrorCode: 0, ErrorMessage: null, updateUserInfo: up });
                } catch {
                }
              }, 1200);
            },
            RequestRutGiaNhapLienMinh(ws, d) {
              const cn = (lmRec(), db.user.LienMinhCaNhan), id = (d && d.LienMinhID) | 0;
              cn.RequestList = cn.RequestList.filter((x) => x !== id);
              db.save();
              send(ws, "NotifyRutGiaNhapLienMinh", { ErrorCode: 0, ErrorMessage: null, LienMinhID: id });
            },
            RequestChapNhanGiaNhapLienMinh(ws, d) {
              const M = "NotifyChapNhanGiaNhapLienMinh", lm = lmRec(), id = (d && d.ThanhVienID) | 0, ok = !!(d && d.Ok);
              if (!lm || !lmQuyen()) return E(ws, M, "Chỉ bang chủ hoặc phó bang được duyệt");
              const i = lm.XinGiaNhapList.findIndex((x) => x.ID === id);
              if (i < 0) return E(ws, M, "Không còn đơn này");
              if (ok && lm.ThanhVienList.length >= lmCapTV(lm)) return E(ws, M, "Bang đã đủ thành viên, hãy nâng cấp Tụ Nghĩa Đường");
              lm.XinGiaNhapList.splice(i, 1);
              const tv = lmTV(id, ok ? 300 : 0);
              if (ok) {
                lm.ThanhVienList.push(tv);
                lm.DiemCongHien += 300;
                lmLog(tv.DisplayName + " gia nhập bang và đăng hương.");
              }
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, ThanhVien: tv, Ok: ok });
              const up = lmUp();
              setTimeout(() => {
                try {
                  send(ws, "NotifyUpdateLienMinhData", { ErrorCode: 0, ErrorMessage: null, updateUserInfo: up });
                } catch {
                }
              }, 300);
            },
            RequestThoatLienMinh(ws) {
              const u = db.user, lm = lmRec();
              if (lm) log("== Roi bang", lm.DisplayName);
              u.LienMinh = null;
              u.LienMinhActivities = { LienMinhID: 0, Contents: [] };
              u.LMsv.chat = [];
              u.LMsv.lua = null;
              db.save();
              send(ws, "NotifyThoatLienMinh", { ErrorCode: 0, ErrorMessage: null });
            },
            RequestDuoiKhoiLienMinh(ws, d) {
              const M = "NotifyDuoiKhoiLienMinh", lm = lmRec(), id = (d && d.TargetId) | 0;
              if (!lm || !lmQuyen()) return E(ws, M, "Không đủ quyền");
              if (id === db.user.Gamer.ID || id === lm.MinhChuID) return E(ws, M, "Không thể trục xuất người này");
              const x = lm.ThanhVienList.find((v) => v.ID === id);
              if (!x) return E(ws, M, "Không có thành viên này");
              lm.ThanhVienList = lm.ThanhVienList.filter((v) => v.ID !== id);
              if (lm.PhoMinhChuID === id) lm.PhoMinhChuID = 0;
              lmLog(x.DisplayName + " bị trục xuất khỏi bang.");
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateUserInfo: lmUp(), targetId: id });
            },
            RequestDoiPhoMinhChu(ws, d) {
              const M = "NotifyDoiPhoMinhChu", lm = lmRec(), id = (d && d.TargetId) | 0;
              if (!lm || lm.MinhChuID !== db.user.Gamer.ID) return E(ws, M, "Chỉ bang chủ được bổ nhiệm");
              if (!lm.ThanhVienList.some((v) => v.ID === id) || id === lm.MinhChuID) return E(ws, M, "Không có thành viên này");
              lm.PhoMinhChuID = id;
              lmSapXep(lm);
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, BangChuId: id });
            },
            RequestDoiMinhChu(ws, d) {
              const M = "NotifyDoiMinhChu", lm = lmRec(), id = (d && d.TargetId) | 0, me = db.user.Gamer.ID;
              if (!lm || lm.MinhChuID !== me) return E(ws, M, "Chỉ bang chủ được nhường chức");
              if (!lm.ThanhVienList.some((v) => v.ID === id) || id === me) return E(ws, M, "Không có thành viên này");
              lm.MinhChuID = id;
              lm.PhoMinhChuID = me;
              lmSapXep(lm);
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, BangChuId: id });
            },
            RequestSuaThongBaoLienMinh(ws, d) {
              const M = "NotifySuaThongBaoLienMinh", lm = lmRec(), s = lmChu(d && d.content).replace(/[<>]/g, "").slice(0, 200);
              if (!lm || lm.MinhChuID !== db.user.Gamer.ID) return E(ws, M, "Chỉ bang chủ được sửa thông báo");
              lm.ThongBao = s;
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, content: s });
            },
            RequestDoiTenBang(ws, d) {
              const M = "NotifyDoiTenBang", lm = lmRec(), ten = lmChu(d && d.NewName);
              if (!lm || lm.MinhChuID !== db.user.Gamer.ID) return E(ws, M, "Chỉ bang chủ được đổi tên");
              {
                const sai = lmTenSai(ten);
                if (sai) return E(ws, M, sai);
              }
              if (!truVP("VatPhamTieuThuList", "VP_DOI_TEN_BANG", 1)) return E(ws, M, "Cần 1 vật phẩm Đổi tên Bang");
              lm.DisplayName = ten;
              lmLog("Bang đổi tên thành " + ten + ".");
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateInfo: lmUp({ VatPhamTieuThuList: db.user.VatPhamTieuThuList }) });
            },
            RequestDangHuongLienMinh(ws, d) {
              const M = "NotifyDangHuongLienMinh", lm = lmRec(), g = db.user.Gamer, cn = db.user.LienMinhCaNhan, cao = !!(d && d.CaoCap);
              if (!lm) return E(ws, M, "Chưởng môn chưa có bang hội");
              if (!cao && !cn.FreeCongHien) return E(ws, M, "Hôm nay đã đăng hương miễn phí");
              if (cao && g.Vang < 100) return E(ws, M, "Không đủ 100 vàng");
              if (cao) g.Vang -= 100;
              else cn.FreeCongHien = false;
              lmCongHien(cao ? 500 : 300);
              lmLog(g.DisplayName + " đăng hương, cống hiến +" + (cao ? 500 : 300) + ".");
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateUserInfo: lmUp() });
            },
            RequestDoiThuongLienMinh(ws, d) {
              const M = "NotifyDoiThuongLienMinh", lm = lmRec(), sv = db.user.LMsv, cn = db.user.LienMinhCaNhan, k = d && d.DoiThuongCodename, c = cfgDTLM()[k];
              if (!lm) return E(ws, M, "Chưởng môn chưa có bang hội");
              if (!c || !c.CodeName || !lmDoiMo(c)) return E(ws, M, "Không có phần thưởng này");
              if ((lm.TangKiemCacLevel | 0) < (c.TangKiemCacRequired | 0)) return E(ws, M, "Cần Tàng Kiếm Các cấp " + c.TangKiemCacRequired);
              if (c.DuyNhat && sv.dtMot[k]) return E(ws, M, "Phần thưởng này chỉ đổi được 1 lần");
              if (c.SoLanTrongNgay && (sv.dt[k] || 0) >= c.SoLanTrongNgay) return E(ws, M, "Hôm nay đã hết lượt đổi");
              if (cn.CongHien < c.CongHien) return E(ws, M, "Không đủ điểm cống hiến");
              cn.CongHien -= c.CongHien;
              sv.dt[k] = (sv.dt[k] || 0) + 1;
              if (c.DuyNhat) sv.dtMot[k] = true;
              const pt = phatThuong(c.CodeName, c.SoLuong);
              log("== Doi thuong bang", k, c.CodeName, "x" + c.SoLuong);
              db.save();
              const r = ptResp([pt]);
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateUserInfo: { ...r.UpdateUserInfo, LienMinhCaNhan: cn }, pt: r });
            },
            RequestFinishNhiemVuLienMinh(ws, d) {
              const M = "NotifyFinishNhiemVuLienMinh", lm = lmRec(), g = db.user.Gamer, cn = db.user.LienMinhCaNhan, no = (d && d.NhiemVuNo) | 0, bq = !!(d && d.BoQua);
              const nv = lm && cn.NhiemVuList.find((x) => x.NhiemVuNo === no && x.Active);
              if (!nv) return E(ws, M, "Không có nhiệm vụ này");
              if (bq) {
                if (g.Vang < 10) return E(ws, M, "Không đủ 10 vàng");
                g.Vang -= 10;
                nv.Count = nv.YeuCau;
              } else if (nv.Count < nv.YeuCau) return E(ws, M, "Chưa hoàn thành nhiệm vụ");
              nv.Active = false;
              lmCongHien(nv.CongHienValue);
              const pt = phatThuong("BAC", g.Level * LM_NV_BAC);
              lmLog(g.DisplayName + " hoàn thành nhiệm vụ bang.");
              db.save();
              const r = ptResp([pt]);
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateUserInfo: { ...r.UpdateUserInfo, ...lmUp() }, pt: r });
            },
            RequestResetNhiemVuLienMinh(ws) {
              const M = "NotifyResetNhiemVuLienMinh", lm = lmRec(), g = db.user.Gamer;
              if (!lm) return E(ws, M, "Chưởng môn chưa có bang hội");
              if (g.Vang < 80) return E(ws, M, "Không đủ 80 vàng");
              g.Vang -= 80;
              lmNVMoi();
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, UpdateUserInfo: lmUp() });
            },
            RequestNangCapCongTrinh(ws, d) {
              const M = "NotifyNangCapCongTrinh", lm = lmRec(), t = (d && d.CongTrinh && d.CongTrinh.CongTrinhType) | 0, key = LM_CT[t], f = LM_LV[t];
              if (!lm || !lmQuyen()) return E(ws, M, "Chỉ bang chủ hoặc phó bang được nâng cấp");
              const c = key && cfgCTLM()[key];
              if (!c) return E(ws, M, "Không có công trình này");
              const lv = lm[f] | 0;
              if (lv + 1 >= c.CongHien.length) return E(ws, M, "Công trình đã đạt cấp tối đa");
              const gia = c.CongHien[lv + 1];
              if (lm.DiemCongHien < gia) return E(ws, M, "Bang chưa đủ " + gia + " cống hiến");
              lm.DiemCongHien -= gia;
              lm[f] = lv + 1;
              lmLog("Nâng cấp " + key + " lên cấp " + (lv + 1) + ".");
              db.save();
              log("== Nang cap", key, lv + 1);
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateUserInfo: lmUp() });
            },
            RequestChatLienMinhInfo(ws) {
              const lm = lmRec(), id = lm ? lm.ID : 0;
              send(ws, "NotifyChatLienMinhInfo", { ErrorCode: 0, ErrorMessage: null, lienminhID: id, listChat: { ID: id, listChat: db.user.LMsv.chat } });
            },
            RequestSendChatLienMinh(ws, d) {
              const M = "NotifySendChatLienMinh", lm = lmRec(), sv = db.user.LMsv, s = String(d && d.Content || "").slice(0, 200);
              if (!lm) return E(ws, M, "Chưởng môn chưa có bang hội");
              return E(ws, M, "Bang viên do máy điều khiển, chưa có trò chuyện");
              const it = { Name: db.user.Gamer.DisplayName, Content: s, SendTime: gioLocal(Date.now()) };
              sv.chat.push(it);
              if (Math.random() < 0.6) {
                const b = lm.ThanhVienList.filter((x) => x.ID !== db.user.Gamer.ID);
                const ai = b[Math.floor(Math.random() * b.length)];
                if (ai) sv.chat.push({ Name: ai.DisplayName, Content: LM_CHAT[Math.floor(Math.random() * LM_CHAT.length)], SendTime: gioLocal(Date.now() + 1e3) });
              }
              sv.chat = sv.chat.slice(-40);
              db.save();
              send(ws, M, { ErrorCode: 0, ErrorMessage: null, NewItem: it, ID: lm.ID });
            },
            // Lua trai: bang chu/pho dot (10 phut), thanh vien tham gia nhan exp moi 7 giay; thoi lua tang he so exp
            RequestSetGioLuaTraiLienMinh(ws) {
              const M = "NotifySetGioLuaTraiLienMinh", lm = lmRec();
              if (!lm || !lmQuyen()) return E(ws, M, "Chỉ bang chủ hoặc phó bang được đốt lửa trại");
              if (lmActive(lm)) return E(ws, M, "Lửa trại đang cháy");
              if (lmNgayLua().dot) return E(ws, M, "Hôm nay đã đốt lửa trại, mai hãy đốt tiếp");
              lmExpLua();
              lmNgayLua().dot = 1;
              lm.DotLuaTraiTime = gioLocal(Date.now());
              lm.DotLuaTraiCount += 1;
              lmLog(db.user.Gamer.DisplayName + " đốt lửa trại.");
              lmLua();
              db.user.LMsv.lua.ThamGia = true;
              db.user.LMsv.lua.NextTimeGetExp = gioLocal(Date.now() + 7e3);
              lmGuiLua(ws, M);
            },
            RequestThamGiaLuaTraiLienMinh(ws) {
              const M = "NotifyThamGiaLuaTraiLienMinh", lm = lmRec();
              if (!lmActive(lm)) return E(ws, M, "Lửa trại chưa được đốt");
              lmLua();
              const L = db.user.LMsv.lua;
              if (!L.ThamGia) {
                L.ThamGia = true;
                L.NextTimeGetExp = gioLocal(Date.now() + 7e3);
              }
              lmGuiLua(ws, M);
            },
            RequestRoiKhoiLuaTraiLienMinh(ws) {
              lmRec();
              lmLua();
              db.user.LMsv.lua.ThamGia = false;
              lmGuiLua(ws, "NotifyRoiKhoiLuaTraiLienMinh");
            },
            RequestGetExpLuaTrai(ws) {
              const M = "NotifyGetExpLuaTrai", lm = lmRec();
              lmLua();
              const L = db.user.LMsv.lua, g = db.user.Gamer;
              const exp = lmExpLua();
              lmGuiLua(ws, M, { Exp: exp, UpdateUserInfo: lmUp({ HeroList: db.user.HeroList }) });
            },
            RequestLienMinhThoiLua(ws, d) {
              const M = "NotifyLienMinhThoiLua", lm = lmRec(), g = db.user.Gamer, knb = !!(d && d.UseKNB);
              const info = lmLua(), L = db.user.LMsv.lua;
              if (!lmActive(lm)) return E(ws, M, "Lửa trại chưa được đốt");
              const t = Date.parse((knb ? L.NextTimeThoiLuaKNB : L.NextTimeThoiLuaFree) + "Z");
              if (Date.now() < t - 1e3) return E(ws, M, "Chưa hết thời gian chờ");
              if (!knb || g.Vang >= info.CostThoiLuaVang) lmExpLua();
              if (knb) {
                if (g.Vang < info.CostThoiLuaVang) return E(ws, M, "Không đủ vàng");
                g.Vang -= info.CostThoiLuaVang;
                L.LuotThoiLuaKNB += 1;
                L.HeSoExp += 10;
                L.NextTimeThoiLuaKNB = gioLocal(Date.now() + 6e3);
              } else {
                if (g.Bac < info.CostThoiLuaBac) return E(ws, M, "Không đủ bạc");
                g.Bac -= info.CostThoiLuaBac;
                L.LuotThoiLuaFree += 1;
                L.HeSoExp += 5;
                L.NextTimeThoiLuaFree = gioLocal(Date.now() + 6e4);
              }
              lmGuiLua(ws, M);
            }
          };
        }
        const handlers = {
          RequestFirstLogon(ws, d) {
            const user = d && (d.user || d.User) || "player";
            send(ws, "NotifyFirstLogonSuccess", {
              ErrorCode: 0,
              ErrorMessage: null,
              AccessToken: "offline-" + user,
              RealUserName: user,
              RealPublisherAccessToken: "",
              PlayedServerList: [1],
              LoginCfg: null,
              Servers: [
                {
                  m_farmClientName: "Offline",
                  m_serverType: 0,
                  m_AddrPort: { m_addr: "127.0.0.1", m_port: PORT },
                  m_CumServer: 1,
                  m_Status: 0,
                  m_GameServerID: 1
                }
              ]
            });
          },
          RequestNextLogon(ws, d) {
            send(ws, "NotifyNextLogonSuccess", { ErrorCode: 0, ErrorMessage: null });
          },
          RequestGetInfo(ws, d) {
            globalThis.__moc = { gia: giaCuongHoa, minh: doiMinh, db, nap: loadDb, nd: { db, lmRec, lmLua, lmActive, lmNgayLua, lmQuyen, lmCapTV, lmDoiMo, cfgDTLM, cfgCTLM, LM_NV_BAC, LM_LUA_NHIP, phatThuong, lkBot, lkDanh, doiMinh, soVP, truVP, cfgNV, doiTrong } };
            try {
              if (db.user.LuanKiem && db.user.HeroList.length) {
                lkRec();
                db.save();
              }
            } catch (e) {
              log("!! lkRec luc dang nhap", e.message);
            }
            send(ws, "NotifyGetInfoSuccess", { ErrorCode: 0, ErrorMessage: null, ServerTimeTick: Date.now() * 1e4 + 621355968e9, ...uiSach() });
          },
          RequestSelectStartDeTu(ws, d) {
            const name = d && d.Name || "NV_PHUONG_CHAN";
            db.user.HeroList = [chiSo(newHero(1, name))];
            db.user.DoiHinh.ListRaTran = [1];
            chuanRaTran(db.user);
            db.save();
            send(ws, "NotifySelectStartDeTu", { ErrorCode: 0, ErrorMessage: null, UpdateInfo: { ErrorCode: 0, HeroList: db.user.HeroList, DoiHinh: db.user.DoiHinh } });
          },
          RequestSelectStartNgua(ws, d) {
            const code = d && d.Name || "NGUA_TAN_XUAN";
            if (!db.user.Gamer.GhiChu.includes("ChonNguaLanDau;")) db.user.Gamer.GhiChu += "ChonNguaLanDau;";
            db.user.ThuCuoi = { ThuCuoiList: [{ ID: 1, GID: 1, CodeName: code, ExpiredTime: "2099-01-01T00:00:00", Duration: 0, isActive: false }] };
            db.save();
            send(ws, "NotifySelectStartNgua", { ErrorCode: 0, ErrorMessage: null, UpdateInfo: { ErrorCode: 0, ThuCuoi: db.user.ThuCuoi, Gamer: db.user.Gamer } });
          },
          RequestActiveNgua(ws, d) {
            var _a;
            const id = d && d.id;
            for (const t of ((_a = db.user.ThuCuoi) == null ? void 0 : _a.ThuCuoiList) || []) t.isActive = t.ID === id;
            db.user.Gamer.curThuCuoi = id;
            db.save();
            send(ws, "NotifyActiveNgua", { ErrorCode: 0, ErrorMessage: null, updateData: { ErrorCode: 0, ThuCuoi: db.user.ThuCuoi } });
          },
          // Thanh: nguoi choi gia (offline) de bat coc / thach dau. Not le = bot da bat, o lai 24 gio.
          RequestGetDongNhanInfo(ws) {
            const v = dnRec();
            db.save();
            dnHenGio(ws, v);
            send(ws, "NotifyGetDongNhanInfo", dnResp(v));
          },
          RequestDanhDongNhan(ws, d) {
            const v = dnRec(), now = Date.now(), g = db.user.Gamer, vang = d && d.TypeRequest === 1;
            const loi = (m) => send(ws, "NotifyDanhDongNhan", { ErrorCode: 1, ErrorMessage: m, DongNhan: dnResp(v), UpdateUserInfo: null, Battle: null, PhanThuong: null });
            if (g.Level < 12) return loi("Môn phái cần đạt cấp 12 để tham gia Diệt Ma");
            if (now < v.start || v.mau <= 0) return loi("Diệt Ma chưa bắt đầu.");
            if (now < (v.next || 0) && !vang) return loi("Chờ " + Math.ceil((v.next - now) / 1e3) + " giây");
            if (vang && now < (v.next || 0)) {
              if (g.Vang < DN_VANG) return loi("Không đủ vàng.");
              g.Vang -= DN_VANG;
            }
            const r = dnDanh(v);
            const botDmg = [];
            for (let i = 1; i <= DN_BOT; i++) {
              const id = BC_ID0 + 9e3 + i, b = v.top[id] || (v.top[id] = { hit: 0, dmg: 0 });
              const n = Math.min(3, Math.max(1, Math.floor((now - (v.botT[id] || v.start)) / (DN_CD * 1e3))));
              v.botT[id] = now;
              const dm = r.dmg * (0.3 + 0.12 * i) * n;
              b.hit += n;
              b.dmg += dm;
              botDmg.push([id, dm]);
            }
            const t = v.top[1] || (v.top[1] = { hit: 0, dmg: 0 });
            t.hit++;
            t.dmg += r.dmg;
            v.luot++;
            v.tong += r.dmg;
            v.mau -= r.dmg;
            v.next = now + DN_CD * 1e3;
            for (const [, dm] of botDmg) v.mau -= dm;
            g.Bac = (g.Bac || 0) + Math.min(2e6, Math.floor(r.dmg / 20));
            let ketThuc = false;
            if (v.mau <= 0) {
              ketThuc = true;
              v.mau = 0;
              t.last = true;
              v.dur = Math.round((now - v.start) / 1e3);
              v.lastTop = dnTop(v.top);
              g.Vang = (g.Vang || 0) + 100 * v.lv;
              const dh = db.user.DanhHieu || (db.user.DanhHieu = {});
              dh.LuotDongNhan = (dh.LuotDongNhan || 0) + 1;
              if (v.dur <= 600) v.lv++;
              v.start = now + DN_HOI * 1e3;
            }
            log("== DongNhan cap", v.lv, "dmg", Math.round(r.dmg), "mau con", Math.round(v.mau), ketThuc ? "HA BOSS" : "");
            db.save();
            send(ws, "NotifyDanhDongNhan", {
              ErrorCode: 0,
              ErrorMessage: null,
              DongNhan: dnResp(v),
              UpdateUserInfo: { ErrorCode: 0, Gamer: g, DanhHieu: ttCapNhat() },
              Battle: r.replay,
              PhanThuong: null
            });
            if (ketThuc) {
              setTimeout(() => {
                try {
                  send(ws, "NotifyOutTimeDanhDongNhan", dnResp(dnRec()));
                } catch {
                }
              }, (r.duration + 4) * 1e3);
              dnHenGio(ws, v);
            }
          },
          RequestGetListOtherPlayer(ws, d) {
            const sv = bcRec(), now = Date.now();
            db.save();
            const ds = bcDanhSach(6).map((b) => g3d(b));
            send(ws, "NotifyListPositionInMain", {
              ErrorCode: 0,
              ErrorMessage: null,
              MyInfo: g3dToi(),
              PosOtherGamers: ds,
              OfflineGamers: ds,
              NoLeList: (sv.noLe || []).filter((x) => x.het > now).map((x) => g3d(bcBot(x.id)))
            });
          },
          RequestGetListOtherUser(ws, d) {
            const bo = d && d.listIDIgnore || [], n = Math.min(60, d && d.Count || 20), thang = db.user.Gamer.ThangThachDauList || [];
            bcRec();
            db.save();
            send(ws, "NotifyGetListOtherUser", { ErrorCode: 0, ErrorMessage: null, listUser: bcDanhSach(n + bo.length).filter((b) => !bo.includes(b.id)).slice(0, n).map((b) => ({ GID: b.id, DisplayName: b.name, Level: b.level, Vip: b.vip, DaThachDau: thang.includes(b.id) })) });
          },
          // ---- Ban be offline: ban la bot co dinh (GID BB_ID0+i, dung bcBot de co ten/cap/doi hinh).
          // BanBeData.Status (da thu trong game): 2 = nguoi khac moi minh (nut Dong y/Tu choi), 1 = ban, 0 = minh da moi (bot dong y sau BB_CHO giay).
          RequestBanBeCuuThuInfo(ws) {
            bcRec();
            bbRec();
            db.save();
            const cuuThu = bcDanhSach(5).map((b) => ({ GID: b.id, DisplayName: b.name, Level: b.level, Type: 1, Vip: b.vip, Online: false, HangLK: 0 }));
            const up = { ErrorCode: 0, Gamer: db.user.Gamer, GiaTriThoiGian: db.user.GiaTriThoiGian, BanBeList: db.user.BanBeList.map((x) => ({ ...x, Nv: bbDong(x.GID, 1).Nv })), CuuThuList: cuuThu };
            send(ws, "NotifyBanBeCuuThuInfo", { ErrorCode: 0, ErrorMessage: null, UpdateInfo: up, UpdateUserInfo: up });
          },
          RequestAddBanBe(ws, d) {
            const M = "NotifyAddBanBe", gid = (d && d.FriendGID) | 0, L = bbRec();
            if (gid < 1e6) return tbErr(ws, M, "Không tìm thấy người chơi");
            const x = L.find((v) => v.GID === gid);
            if (x && x.Status === 1) return tbErr(ws, M, "Đã là bạn bè rồi");
            if (x && x.Status === 2) x.Status = 1;
            else if (!x) {
              L.push(bbDong(gid, 0));
              db.user.BBsv.t[gid] = Date.now();
            }
            bbGui(ws, M);
          },
          RequestAcceptBanBe(ws, d) {
            const M = "NotifyAcceptBanBe", x = bbRec().find((v) => v.GID === ((d && d.FriendGID) | 0));
            if (!x) return tbErr(ws, M, "Không có lời mời này");
            x.Status = 1;
            bbGui(ws, M);
          },
          RequestDeleteBanBe(ws, d) {
            const M = "NotifyDeleteBanBe", L = bbRec(), i = L.findIndex((v) => v.GID === ((d && d.FriendGID) | 0));
            if (i < 0) return tbErr(ws, M, "Không có trong danh sách");
            L.splice(i, 1);
            bbGui(ws, M);
          },
          RequestSearchBanBe(ws, d) {
            const ten = String(d && d.Name || "").toLowerCase(), lv = (d && d.Level) | 0;
            const ds = Array.from({ length: 40 }, (_, i) => bcBot(BB_ID0 + i + 1)).filter((b) => lv > 0 ? Math.abs(b.level - lv) <= 5 : bbKhongDau(b.name).includes(bbKhongDau(ten))).slice(0, 20).map((b) => bbDong(b.id, 1));
            send(ws, "NotifySearchBanBe", { ErrorCode: 0, ErrorMessage: null, ListData: ds });
          },
          RequestGetFriendsDoiHinh(ws, d) {
            const ids = d && d.ListFriends || [], n = Math.max(1, (d && d.NumPlayerInDoiHinh) | 0 || 2);
            const ListHeros = ids.filter((g) => g >= 1e6).map((g) => {
              const b = g >= BC_ID0 ? bcBot(g) : bcTuLK(g), nv = b.nv.slice(0, n);
              return { GID: g, HeroIds: nv.map((_, i) => i + 1), HeroCodeNames: nv, HeroLevels: nv.map(() => b.level) };
            });
            send(ws, "NotifyGetFriendsDoiHinh", { ErrorCode: 0, ErrorMessage: null, ListHeros });
          },
          RequestSendMail(ws, d) {
            const M = "NotifySendMail", gid = (d && d.GID) | 0, nd = String(d && d.Content || "").trim().slice(0, 120);
            if (!bbRec().some((x) => x.GID === gid && x.Status === 1)) return tbErr(ws, M, "Kết bạn rồi mới gửi thư được");
            if (!nd) return tbErr(ws, M, "Thư chưa có chữ nào");
            const sv = db.user.BBsv;
            sv.tl = (sv.tl || []).filter((x) => x.gid !== gid).concat([{ gid, nd, luc: Date.now() }]).slice(-20);
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null });
          },
          RequestChatThanhInfo(ws) {
            const co = !!db.user.CHsv, L = chatRec();
            if (!co) db.save();
            send(ws, "NotifyChatThanhInfo", { ErrorCode: 0, ErrorMessage: null, listChat: L });
          },
          RequestSendChatThanh(ws, d) {
            const M = "NotifySendChatThanh", s = String(d && d.Content || "").trim().slice(0, 120), L = chatRec();
            if (!s) return tbErr(ws, M, "Chưa có chữ nào");
            L.push({ GID: 0, Ten: db.user.Gamer.DisplayName, Content: s, Luc: Date.now() });
            const n = L.length;
            if (Math.random() < 0.8) L.push(chatDong(chonMot(chatNguoi()), chatDap(s), Date.now() + 1500));
            db.user.CHsv.L = L.slice(-40);
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, traLoi: L.length > n });
          },
          RequestTangTheLuc(ws, d) {
            const M = "NotifyTangTheLuc", gid = (d && d.EnemyID) | 0, g = db.user.Gamer, max = cfgOT().MaxLuotTangTheLuc || 10;
            const k = "TangTheLuc" + gid + ";", dem = (g.GhiChuTrongNgay.match(/TangTheLuc\d+;/g) || []).length;
            if (g.GhiChuTrongNgay.includes(k)) return tbErr(ws, M, "Hôm nay đã mời rượu người này");
            if (dem >= max) return tbErr(ws, M, "Hôm nay đã hết lượt mời rượu");
            if (gid < 1e6) return tbErr(ws, M, "Không tìm thấy người chơi");
            const b = gid >= BC_ID0 ? bcBot(gid) : bcTuLK(gid);
            g.GhiChuTrongNgay += k;
            db.user.GiaTriThoiGian.TheLuc += 1;
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, EnemyId: gid, EnemyName: b.name, UpdateUserInfo: { ErrorCode: 0, Gamer: g, GiaTriThoiGian: db.user.GiaTriThoiGian } });
          },
          RequestBatCoc(ws, d) {
            const M = "NotifyBatCoc", g = db.user.Gamer, gt = db.user.GiaTriThoiGian, sv = bcRec(), id = (d && d.OfflineUser) | 0;
            if (g.Level <= 15) return tbErr(ws, M, "Mon phai can cap 16");
            if (id < BC_ID0) return tbErr(ws, M, "Khong tim thay nguoi nay");
            if ((gt.LuotBatCoc || 0) >= bcLuotVip(g.Vip)) return tbErr(ws, M, "Het luot bat coc hom nay");
            const b = bcBot(id), kq = bcDanh(b);
            gt.LuotBatCoc = (gt.LuotBatCoc || 0) + 1;
            let bac = 0;
            if (kq.win) {
              bac = b.level * 1e3;
              g.Bac += bac;
              sv.noLe = (sv.noLe || []).filter((x) => x.het > Date.now() && x.id !== id).concat([{ id, het: Date.now() + 24 * 3600 * 1e3 }]).slice(-4);
            }
            log("== BatCoc", b.name, "cap", b.level, "x" + b.mul.toFixed(2), "thang:", kq.win, "luot", gt.LuotBatCoc);
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, GID: id, Battle: kq.replay, PhanThuong: null, ExpMP: 0, Bac: bac, ExpNV: 0, UpdateUserInfo: { ...upAll(), GiaTriThoiGian: gt } });
          },
          RequestThachDau(ws, d) {
            const M = "NotifyKetQuaThachDau", g = db.user.Gamer, id = (d && d.EnemyID) | 0, k = (d && d.TienCuoc) | 0;
            bcRec();
            if (id < BC_ID0 && !(id >= 1e6)) return tbErr(ws, M, "Doi thu khong ton tai");
            const b = id >= BC_ID0 ? bcBot(id) : bcTuLK(id);
            const tien = [0, 1, 2.5, 5][k] * g.Level * 1e3 || 0;
            if (g.Bac < tien) return tbErr(ws, M, "Khong du bac de cuoc");
            if ((db.user.BCsv.td | 0) >= 60) return tbErr(ws, M, "Hết 60 lượt thách đấu hôm nay");
            db.user.BCsv.td = (db.user.BCsv.td | 0) + 1;
            const L = g.ThangThachDauList = g.ThangThachDauList || [];
            if (tien && L.includes(id)) {
              db.user.BCsv.td--;
              return tbErr(ws, M, "Hôm nay đã thắng người này, đấu lại thì không cược");
            }
            const kq = bcDanh(b, tdMul(id));
            if (kq.win) {
              g.Bac += tien;
              if (!L.includes(id)) L.push(id);
            } else g.Bac -= tien;
            if (tien) {
              const sv = db.user.BCsv;
              sv.tdM = Math.max(0.6, Math.min(2.5, (sv.tdM || 0.85) + (kq.win ? 1 : -1) * TD_BUOC * tien / g.Level / 1e3));
            }
            log("== ThachDau", b.name, "cuoc", tien, "thang:", kq.win);
            db.save();
            send(ws, M, {
              ErrorCode: 0,
              ErrorMessage: null,
              EnemyID: id,
              EnemyName: b.name,
              TienCuoc: tien,
              IsWon: kq.win,
              Battle: kq.replay,
              UpdateUserInfo: upAll(),
              PhanThuong: null,
              ExpMonPhai: 0,
              ExpDeTu: 0
            });
          },
          RequestHighlight(ws, d) {
            send(ws, "NotifyHighlight", { ErrorCode: 0, ErrorMessage: null, listItem: [{ Index: 0, Msg: "Mong Vo Lam - ban offline" }] });
          },
          // Nhan qua trong thu: MailID = -1 la "Nhan tat" (client moi). Thu qua Type 0, Content = JSON {Msg, ListPT:[{Name,Count,Level}]}; nhan xong Status 2.
          RequestUseMailPhanThuong(ws, d) {
            if (Array.isArray(d)) d = d[0];
            const id = d && typeof d === "object" ? d.MailID ?? d.mailID ?? -1 : d ?? -1;
            const L = db.user.MailList || (db.user.MailList = []);
            const chon = L.filter((m) => (m.Type | 0) === 0 && (m.Status | 0) !== 2 && (id === -1 || m.Id === id));
            if (!chon.length) return send(ws, "NotifyUseMailPhanThuong", { ErrorCode: 1, ErrorMessage: "Không có quà để nhận" });
            const out = [];
            for (const m of chon) {
              let c = {};
              try {
                c = typeof m.Content === "string" ? JSON.parse(m.Content) : m.Content || {};
              } catch {
              }
              for (const p of c.ListPT || c.listPT || []) {
                const x = phatThuong(p.Name || p.name, p.Count || p.count || 1, p.Level || p.level || 1);
                if (x) out.push(x);
              }
              m.Status = 2;
            }
            db.save();
            const r = ptResp(out);
            r.UpdateUserInfo.MailList = L;
            r.PhanThuongTitle = "Nhận quà";
            r.PhanThuongDesc = "Đã nhận quà từ " + chon.length + " thư";
            send(ws, "NotifyUseMailPhanThuong", r);
          },
          // Client moi: menu noi nap tien that (chuyen khoan, QR) -> ban offline khong co
          // Menu nap rieng cua client mongminhchu (FloatMenu, dac ta: scratchpad floatmenu_spec.md). Ban offline: bam muc nap la cong KNB ngay
          // qua napKnb (VIP, tich luy nap, tich nap hang ngay tinh theo). Khong hien thong tin thanh toan nao (qr_png/transfer de trong).
          // Ti le 10 d = 1 KNB (GUESS, 10.000 d = 1.000 KNB = 1 goi "Nap ngay" cu). Client hien cho "dang cho" ~5 s roi hoi topupstatus -> "paid".
          RequestFloatMenu(ws, d) {
            d = d && typeof d === "object" ? d : {};
            const op = String(d.Op || "init"), g = db.user.Gamer, FM = db.user.FMnap || (db.user.FMnap = { don: {}, ls: [] });
            const tra = (x) => send(ws, "NotifyFloatMenu", { Op: op, Seq: d.Seq || 0, ErrorCode: 0, ErrorMessage: null, ...x });
            const loi = (m) => send(ws, "NotifyFloatMenu", { Op: op, Seq: d.Seq || 0, ErrorCode: 1, ErrorMessage: m, Data: null });
            const MUC = [1e4, 2e4, 5e4, 1e5, 2e5, 5e5, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7];
            const knbCua = (f) => Math.floor(f / 10);
            const gio = () => (/* @__PURE__ */ new Date()).toISOString().slice(0, 19).replace("T", " ");
            if (op === "init") return tra({ IconVer: "", Data: {} });
            if (op === "icon") return tra({ IconVer: "", Png: "", Data: {} });
            if (op === "stats") return tra({
              Name: g.DisplayName || g.UserName,
              Account: g.UserName,
              Realm: "Offline",
              Level: g.Level,
              Vip: g.Vip,
              TichNap: g.KnbDaNap || 0,
              Vang: g.Vang,
              Bac: g.Bac,
              TheLuc: (db.user.GiaTriThoiGian || {}).TheLuc || 0,
              DeTu: db.user.HeroList.length,
              Ai: g.GiangHoMoKhoa || 0,
              The: [],
              Data: {}
            });
            if (op === "tiers") return tra({ Data: { balance: 0, tiers: { presets: MUC, tiers: [] } } });
            if (op === "shop") return tra({ Data: { balance: 0, settings: { rate_e4: 0, min: 0, step: 0, gold_enabled: false, presets: [] }, products: [] } });
            if (op === "ledger") {
              const p = Math.max(1, d.Page | 0), L = FM.ls.slice().reverse();
              return tra({ Data: { balance: 0, items: L.slice((p - 1) * 10, p * 10), more: L.length > p * 10 } });
            }
            if (op === "codes") return tra({ List: [], Data: {} });
            if (op === "topup") {
              const f = Math.floor(+d.Amount || 0);
              if (!(f >= 1e3 && f <= 1e9)) return loi("Mệnh giá không hợp lệ.");
              const c = knbCua(f), code = "OFF" + Date.now().toString(36).toUpperCase();
              napKnb(c);
              FM.don = { [code]: { c, at: gio() } };
              FM.ls.push({ amount: c, at: gio(), note: "Nạp " + f.toLocaleString("vi-VN") + " đ → " + c + " KNB" });
              if (FM.ls.length > 200) FM.ls.shift();
              db.save();
              log("== nap menu", f, "d ->", c, "KNB");
              tra({ Data: { code, face_amount: f, credit_amount: c, expires_in: 0, qr_png: "", transfer: { amount: f, bank_name: "", account_number: "", account_name: "", content: "" } } });
              return send(ws, "NotifyFloatMenu", { Op: "money", Seq: 0, ErrorCode: 0, ErrorMessage: null, UpdateUserInfo: upAll(), Data: {} });
            }
            if (op === "topupstatus") {
              const o = FM.don[d.Code];
              return o ? tra({ Data: { status: "paid", credit_amount: o.c, credited_at: o.at, balance: 0 } }) : loi("Không có đơn này.");
            }
            if (op === "topupcancel") return tra({ Data: { wait: 0 } });
            if (op === "redeem") {
              const m = /^(?:NAP)?(\d{1,7})$/i.exec(String(d.Code || "").trim());
              if (!m || +m[1] < 1) return loi("Gõ NAP kèm số KNB, ví dụ NAP5000.");
              napKnb(+m[1]);
              return tra({ UpdateUserInfo: upAll(), Data: {} });
            }
            return loi("Bản offline không có mục này. Dùng tab Nạp xu.");
          },
          RequestReadAllMail(ws) {
            for (const m of db.user.MailList || []) if ((m.Status | 0) === 0) m.Status = 1;
            db.save();
            send(ws, "NotifyReadAllMail", { ErrorCode: 0, ErrorMessage: null });
          },
          RequestRefreshMail(ws, d) {
            const u = db.user, truoc = JSON.stringify([u.MailList, u.BanBeList, u.BBsv]);
            if (!u.ThuChao) {
              u.ThuChao = 1;
              thuHeThong("Chào chưởng môn. Bấm vào người đang đi trong thành để mời rượu, kết bạn hay thách đấu. Thư của bạn bè và quà của chủ game đều nằm ở đây.");
            }
            bbRec();
            const now = Date.now();
            u.MailList = (u.MailList || []).filter((m) => (m.Type | 0) === 0 && (m.Status | 0) !== 2 || !m.Luc || now - m.Luc < 7 * 864e5);
            if (JSON.stringify([u.MailList, u.BanBeList, u.BBsv]) !== truoc) db.save();
            send(ws, "NotifyRefreshMail", { ErrorCode: 0, ErrorMessage: null, MailList: db.user.MailList });
          },
          // d la base64 cua [4 byte][4 byte]{"lienminhID":n}. Offline: chua co bang.
          RequestChangeNextPos(ws, d) {
            const sv = db.user.LMsv, b = sv && sv.ntb;
            if (!b || !d || d.isNienThu) return;
            const dx = d.X - NT_POS[0], dz = d.Z - NT_POS[1];
            if (dx * dx + dz * dz > NT_R * NT_R || Math.abs(d.Y - NT_POS[2]) > 1.5) return;
            ntTick();
            const now = Date.now();
            if (ntHet(b) || now - b.lastHit < 1500) return;
            b.lastHit = now;
            b.CurHP -= 1;
            b.TotalScore += 1;
            b.me += 1;
            ntDayTu(ws);
            if (ntHet(b)) {
              const pt = ntKet();
              return send(ws, "NotifyDanhNienThu", { ErrorCode: 0, ErrorMessage: null, NienThu: null, phanthuong: pt });
            }
            db.save();
            send(ws, "NotifyUpdateNienThu", { ErrorCode: 0, ErrorMessage: null, NienThu: ntData(b) });
          },
          RequestDanhGiangHo(ws, d) {
            d = d || {};
            if (d.Auto) return autoGiangHo(ws, handlers, d);
            const { simulate } = require_battle();
            const gh = cfgGH()[d.GiangHoIdx || 0];
            const nv = gh && gh.NhiemVuList[d.NhiemVuIdx || 0];
            if (!nv) return send(ws, "NotifyDanhGiangHo", { ErrorCode: 1, ErrorMessage: "Khong co nhiem vu" });
            {
              const GL = (d.GiangHoTinhAnh ? db.user.GiangHoTinhAnh : db.user.GiangHo) || [], gi = d.GiangHoIdx | 0, ni = d.NhiemVuIdx | 0;
              const truoc = GL.find((x) => x.GiangHoIdx === gi - 1), cur = GL.find((x) => x.GiangHoIdx === gi);
              if (gi > 0 && !(truoc && truoc.HoanThanh > 0)) return tbErr(ws, "NotifyDanhGiangHo", "Phải đánh bại boss cuối của ải trước mới mở được ải này");
              if (ni > 0 && !(cur && cur.NhiemVu[ni - 1] && cur.NhiemVu[ni - 1].S > 0)) return tbErr(ws, "NotifyDanhGiangHo", "Phải thắng cửa trước mới đánh được cửa này");
            }
            {
              const t = db.user.GiaTriThoiGian, L = (d.GiangHoTinhAnh ? db.user.GiangHoTinhAnh : db.user.GiangHo) || [], x = L.find((r2) => r2.GiangHoIdx === (d.GiangHoIdx | 0)), T = x && x.NhiemVu[d.NhiemVuIdx | 0];
              if (T && T.T >= nv.SoLuot1Ngay) return tbErr(ws, "NotifyDanhGiangHo", "Hết lượt đánh cửa này hôm nay");
              if (t.TheLuc <= 0) return tbErr(ws, "NotifyDanhGiangHo", "Đã hết thể lực");
              t.TheLuc -= 1;
              db.save();
            }
            const me = doiMinh();
            const foes = doiDich(nv.DoiHinh, (gh.HeSoSucManh || 1) * (d.GiangHoTinhAnh ? 1 : heSoDe(d.GiangHoIdx | 0)));
            let testBatch = null;
            if (GM && GM.TestVC && me[0]) {
              const all = Object.keys(cfgVC()).filter((k) => cfgVC()[k].LoaiSach === "CHIEU_THUC");
              const nc = Object.keys(cfgVC()).filter((k) => cfgVC()[k].LoaiSach === "NOI_CONG"), bp = Object.keys(cfgVC()).filter((k) => cfgVC()[k].LoaiSach === "BO_PHAP");
              const pas = (k) => [{ code: nc[(i0 + k) % nc.length], level: 10 }, { code: bp[(i0 + k) % bp.length], level: 10 }];
              const i0 = (db.user.TestVCIdx || 0) % 108;
              testBatch = Array.from({ length: 12 }, (_, k) => all[(i0 + k) % all.length]);
              db.user.TestVCIdx = (i0 + 12) % 108;
              db.save();
              const base = me[0], fb = foes[0];
              me.length = 0;
              foes.length = 0;
              for (let k = 0; k < 6; k++) {
                me.push({ ...base, BX: void 0, BZ: void 0, HID: k === 0 ? base.HID : 50 + k, PosX: Math.floor(k / 3), PosY: 1 + k % 3, Skill: testBatch[k], VCList: [testBatch[k]], Passives: pas(k) });
                foes.push({ ...fb, HID: 101 + k, Menh: base.Menh, Ngoai: base.Ngoai / 3, ThanPhap: base.ThanPhap, Noi: base.Noi, PosX: Math.floor(k / 3), PosY: 1 + k % 3, Skill: testBatch[6 + k], VCList: [testBatch[6 + k]], Passives: pas(6 + k) });
              }
              log("== TestVC lo", i0, "/", all.length, ":", testBatch.join(","));
              if (GM && GM.TestHeal) for (const u of me) {
                u.Skill = "VC_VAN_PHAT_TRIEU_TONG";
                u.VCList = [u.Skill];
              }
            }
            let r = simulate(me, foes, { name1: db.user.Gamer.DisplayName, name2: nv.TenHienThi, khiThe1: db.user.Gamer.KhiThe });
            if (fs.existsSync(path.join("S:/", "data", "debug_grid"))) r = require_battle().debugGrid(me[0], foes[0]);
            log("== procs", JSON.stringify(r.procs || {}));
            log("== tran", gh.TenHienThi, "/", nv.TenHienThi, "thang:", r.win === 1, "thoi gian", r.duration, "s, so trang thai", r.replay.States.length);
            const win = r.win === 1;
            const ghIdx = d.GiangHoIdx || 0, nvIdx = d.NhiemVuIdx || 0;
            const drops = [];
            if (win) {
              drops.push(...ghThang(gh, nv, ghIdx, nvIdx, r.replay.Team1Data.SoSao, !!d.GiangHoTinhAnh));
              db.save();
            }
            if (d.__kq) Object.assign(d.__kq, { win, drops, nv, gh });
            send(ws, "NotifyDanhGiangHo", {
              ErrorCode: 0,
              ErrorMessage: null,
              Battle: r.replay,
              NhiemVuIdx: d.NhiemVuIdx || 0,
              GiangHoIdx: d.GiangHoIdx || 0,
              Auto: d.__auto || null,
              ExpMP: win ? nv.ExpThuong : 0,
              ExpDeTu: win ? nv.ExpThuong : 0,
              BacReward: win ? nv.BacThuong : 0,
              UpdateUserInfo: { ErrorCode: 0, Gamer: db.user.Gamer, GiangHo: db.user.GiangHo, GiangHoTinhAnh: db.user.GiangHoTinhAnh, HeroList: db.user.HeroList, GiaTriThoiGian: db.user.GiaTriThoiGian, DanhHieu: ttCapNhat(), ...drops.length ? {
                TrangBiList: db.user.TrangBiList,
                VoCongList: db.user.VoCongList,
                ManhTrangBiList: db.user.ManhTrangBiList,
                ManhVoCongList: db.user.ManhVoCongList,
                HonNhanVatList: db.user.HonNhanVatList
              } : {} },
              PhanThuong: drops.length ? { ErrorCode: 0, PhanThuongList: drops } : null,
              GiangHoTinhAnh: !!d.GiangHoTinhAnh
            });
          },
          // Danh nhanh (quet ai): nhiem vu da thang it nhat 1 lan thi nhan thuong ngay, khong danh. Moi lan bam quet GH_QUET luot.
          RequestDanhNhanhGiangHo(ws, d) {
            d = d || {};
            log("== DanhNhanhGH", JSON.stringify(d));
            const M = "NotifyDanhNhanhGiangHo", ta = !!d.GiangHoTinhAnh, ghIdx = d.GiangHoIdx | 0, nvIdx = d.NhiemVuIdx | 0;
            const gh = cfgGH()[ghIdx], nv = gh && gh.NhiemVuList[nvIdx];
            if (!nv) return tbErr(ws, M, "Không có nhiệm vụ này");
            const rec = (ta ? db.user.GiangHoTinhAnh || [] : db.user.GiangHo).find((x) => x.GiangHoIdx === ghIdx), nvr = rec && rec.NhiemVu[nvIdx];
            if (!nvr || !(nvr.S > 0)) return tbErr(ws, M, "Chưởng môn phải đánh thắng nhiệm vụ này trước");
            const t = db.user.GiaTriThoiGian, cho = dnCho();
            if (t.TheLuc <= 0) return tbErr(ws, M, "Đã hết thể lực");
            if (nvr.T >= nv.SoLuot1Ngay) return tbErr(ws, M, "Hết lượt đánh cửa này hôm nay");
            if (cho.con && !d.DungKNB) return tbErr(ws, M, "Chờ " + Math.ceil(cho.con / 6e4) + " phút nữa mới đánh nhanh được");
            if (cho.con) {
              if (db.user.Gamer.Vang < cho.gia) return tbErr(ws, M, "Không đủ vàng");
              db.user.Gamer.Vang -= cho.gia;
            }
            const luot = Math.min(GH_QUET, t.TheLuc, nv.SoLuot1Ngay - nvr.T);
            t.TheLuc -= luot;
            t.DNms = Date.now();
            const PT = [], E = [], B = [];
            for (let k = 0; k < luot; k++) {
              const g = db.user.Gamer, bac0 = g.Bac;
              const drops = ghThang(gh, nv, ghIdx, nvIdx, nvr.S, ta);
              const hien = drops.map((p) => p.Loai === 12 ? { ...p, Name: manhTen(p.Name) } : p.Loai === 11 && /^MVC_/.test(p.Name) ? { ...p, Name: p.Name.slice(1) } : p);
              PT.push({ ErrorCode: 0, ErrorMessage: null, PhanThuongList: hien });
              E.push(nv.ExpThuong);
              B.push(nv.BacThuong);
            }
            db.user.GiaTriThoiGian.LastTimeDanhNhanhGH = gioLocal(Date.now());
            db.save();
            send(ws, M, {
              ErrorCode: 0,
              ErrorMessage: null,
              PhanThuong: PT,
              GiangHoIdx: ghIdx,
              NhiemVuIdx: nvIdx,
              ExpMP: E,
              ExpDeTu: E,
              BacReward: B,
              UpdateUserInfo: { ...upAll(), GiangHo: db.user.GiangHo, GiangHoTinhAnh: db.user.GiangHoTinhAnh, DanhHieu: ttCapNhat() },
              GiangHoTinhAnh: ta
            });
          },
          // ---- Trang phuc Hoang Kim: tra ve UserInfo phang (client goi UserInfo.UpdateInfo voi chinh goi tra ve)
          RequestCreateCostume(ws, d) {
            d = d || {};
            log("== CreateCostume", JSON.stringify(d));
            const M = "NotifyCreateCostume", c = cfgCS()[d.Costume], L = db.user.CostumeList || (db.user.CostumeList = []);
            if (!c) return tbErr(ws, M, "Không có trang phục này");
            if (!db.user.HeroList.some((h) => h.Name === c.NhanVat)) return tbErr(ws, M, "Chưởng môn chưa có đệ tử này");
            if (L.some((x) => x.CodeName === d.Costume)) return tbErr(ws, M, "Đã chế tạo trang phục này rồi");
            const can = cfgOT().NumToLua0 || 50, phoi = (c.Stats_0 || {}).PhoiGiap;
            if (soVP("VatPhamTieuThuList", "VP_TO_COSTUME") < can) return tbErr(ws, M, "Không đủ Kim Tàm Ti");
            if (phoi && !db.user.TrangBiList.some((t) => t.ID === d.PhoiGiapID && t.Name === phoi)) return tbErr(ws, M, "Chưởng môn cần có phôi để chế tạo");
            if (phoi) csTieuPhoi(d.PhoiGiapID, phoi);
            truVP("VatPhamTieuThuList", "VP_TO_COSTUME", can);
            L.push({ ID: 1 + Math.max(0, ...L.map((x) => x.ID)), CodeName: d.Costume, TinhLuyen: 0, HongNgoc: 0, LamNgoc: 0, HoangNgoc: 0, TuNgoc: 0, GID: 1 });
            db.save();
            send(ws, M, csResp());
          },
          RequestTinhLuyenCostume(ws, d) {
            d = d || {};
            const M = "NotifyTinhLuyenCostume", cs = (db.user.CostumeList || []).find((x) => x.ID === d.ID);
            if (!cs) return tbErr(ws, M, "Không có trang phục này");
            if ((cs.TinhLuyen | 0) >= 3) return tbErr(ws, M, "Trang phục đã tinh luyện tối đa");
            const can = cfgOT()["NumToLua" + ((cs.TinhLuyen | 0) + 1)] || 100;
            if (!truVP("VatPhamTieuThuList", "VP_TO_COSTUME", can)) return tbErr(ws, M, "Không đủ Kim Tàm Ti");
            cs.TinhLuyen = (cs.TinhLuyen | 0) + 1;
            db.save();
            send(ws, M, csResp());
          },
          RequestTakeOnCostume(ws, d) {
            d = d || {};
            const M = "NotifyTakeOnCostume", cs = (db.user.CostumeList || []).find((x) => x.ID === d.ID), h = db.user.HeroList.find((x) => x.HID === d.HID);
            if (!cs || !h) return tbErr(ws, M, "Không có trang phục hoặc đệ tử");
            if ((cfgCS()[cs.CodeName] || {}).NhanVat !== h.Name) return tbErr(ws, M, "Trang phục không dành cho đệ tử này");
            for (const x of db.user.HeroList) if (x.CostumeID === cs.ID) x.CostumeID = 0;
            h.CostumeID = cs.ID;
            db.save();
            send(ws, M, csResp());
          },
          RequestTakeOffCostume(ws, d) {
            d = d || {};
            const M = "NotifyTakeOffCostume", h = db.user.HeroList.find((x) => x.HID === d.HID);
            if (!h) return tbErr(ws, M, "Không có đệ tử");
            h.CostumeID = 0;
            db.save();
            send(ws, M, csResp());
          },
          RequestKhamNgocCostume(ws, d) {
            d = d || {};
            log("== KhamNgocCostume", JSON.stringify(d));
            const M = "NotifyKhamNgocCostume", cs = (db.user.CostumeList || []).find((x) => x.ID === d.ID), l = loaiNgocCS(d.LoaiNgoc), cap = d.Count | 0, o = cfgOT();
            if (!cs || !CS_NGOC[l]) return tbErr(ws, M, "Không có trang phục hoặc ngọc");
            if (!(o.NgocSoLuongCan[cap] > 0)) return tbErr(ws, M, "Cấp ngọc không hợp lệ");
            if (cap > (o["MaxLvlNgoc" + ((cs.TinhLuyen | 0) + 1)] || 10)) return tbErr(ws, M, "Cần tinh luyện trang phục để khảm ngọc cấp này");
            const f = CS_NGOC[l], vp = CS_NGOC_VP[l], cu = cs[f] | 0, coLai = cu ? o.NgocSoLuongCan[cu] : 0;
            if (soVP("VatPhamTieuThuList", vp) + coLai < o.NgocSoLuongCan[cap]) return tbErr(ws, M, "Không đủ ngọc");
            if (coLai) themVP("VatPhamTieuThuList", vp, coLai);
            truVP("VatPhamTieuThuList", vp, o.NgocSoLuongCan[cap]);
            cs[f] = cap;
            db.save();
            send(ws, M, csResp());
          },
          RequestGoNgocCostume(ws, d) {
            d = d || {};
            const M = "NotifyGoNgocCostume", cs = (db.user.CostumeList || []).find((x) => x.ID === d.ID), l = loaiNgocCS(d.LoaiNgoc), f = CS_NGOC[l];
            if (!cs || !f || !(cs[f] > 0)) return tbErr(ws, M, "Chưa khảm ngọc");
            themVP("VatPhamTieuThuList", CS_NGOC_VP[l], cfgOT().NgocSoLuongCan[cs[f]] || 0);
            cs[f] = 0;
            db.save();
            send(ws, M, csResp());
          },
          // Ty Thi: KhieuChien = true danh, false = bai phuc (roi bo). Thang/thua deu co qua (client co ca 2 popup).
          RequestTyThi(ws, d) {
            d = d || {};
            log("== TyThi", JSON.stringify(d));
            const M = "NotifyTyThi", L = tyThiDon(), x = L[d.TyThiIndex | 0], g = db.user.Gamer;
            if (!x) return tbErr(ws, M, "Tam Ma da roi di");
            L.splice(L.indexOf(x), 1);
            if (!d.KhieuChien) {
              db.save();
              return send(ws, M, { ErrorCode: 0, ErrorMessage: null, Battle: null, PhanThuong: { ErrorCode: 0, PhanThuongList: [], UpdateUserInfo: { ErrorCode: 0, Gamer: g } }, UpdateUserInfo: { ErrorCode: 0, Gamer: g } });
            }
            const { simulate } = require_battle();
            const me = doiMinh(), k = TT_MUL[x.Loai] || 1;
            const bong = doiMinh().map((u, i) => ({ ...u, HID: 101 + i, Menh: u.Menh * k, Ngoai: u.Ngoai * k, ThanPhap: u.ThanPhap * k, Noi: u.Noi * k, VCSettings: [] }));
            const r = simulate(me, bong, { name1: g.DisplayName, name2: "Tam Ma" });
            const win = r.win === 1, n = x.Loai + 1;
            log("== TyThi loai", x.Loai, "thang:", win, r.duration, "s");
            const pt = (win ? [["BAC", 5e4 * n * n], ["VP_BOI_DUONG_DAN", 5 * n], ["VP_TIEN_LINH_DAN", 10 * n]] : [["BAC", 1e4 * n]]).map(([c, q]) => phatThuong(c, q)).filter(Boolean);
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, Battle: r.replay, PhanThuong: { ErrorCode: 0, PhanThuongList: pt, UpdateUserInfo: upAll() }, UpdateUserInfo: upAll() });
          },
          // ---- Quang Minh Dinh
          RequestQMDInfo(ws) {
            const q = qmdRec();
            db.save();
            send(ws, "NotifyQMDInfo", { ErrorCode: 0, ErrorMessage: null, info: q.info });
          },
          RequestQMDSelect(ws, d) {
            const M = "NotifyQMDSelect", q = qmdRec(), info = q.info;
            if (d && d.info) {
              for (const i of [1, 2, 3, 4]) {
                const a = info["NV" + i], b = d.info["NV" + i];
                if (a && b) {
                  a.DHPosX = +b.DHPosX || 0;
                  a.DHPosY = +b.DHPosY || 0;
                  if (b.ChienThuat) a.ChienThuat = b.ChienThuat;
                }
              }
            } else {
              const ch = d && d.Choice;
              if (info.State < 1 || info.State >= 17 || !ch || ![1, 2, 3].some((k) => info["NextChoice" + k] === ch)) return tbErr(ws, M, "Lua chon khong hop le");
              const st = info.State, nv = Math.floor((st - 1) / 4) + 1, loai = (st - 1) % 4;
              if (loai === 0) info["NV" + nv].Name = ch;
              else info["NV" + nv]["Skill" + loai] = ch;
              info.State = st + 1;
              qmdLuaChon(info);
              log("== QMD chon", st, ch);
            }
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, info });
          },
          RequestQMDXongPha(ws) {
            const M = "NotifyQMDXongPha", q = qmdRec(), info = q.info, c = cfgQMD();
            if (info.State < 17) return tbErr(ws, M, "Chua chon xong doi hinh");
            const { simulate } = require_battle();
            const me = [1, 2, 3, 4].map((i) => info["NV" + i]).map((n, i) => {
              const cs = qmdChiSoNV(n.Name, info.NVLevel), ct = n.ChienThuat || {};
              return {
                ...cfgNV(n.Name),
                HID: i + 1,
                Name: n.Name,
                Costume: n.Name,
                Level: info.NVLevel,
                Menh: cs.Menh,
                Ngoai: cs.Ngoai,
                ThanPhap: cs.Than,
                Noi: cs.Khi,
                PosX: Math.floor(i / 3),
                PosY: 1 + i % 3,
                BX: -n.DHPosX * TH_W,
                BZ: 2.5 + n.DHPosY * TH_D,
                TrangThai: { ChienThuat: ct.ChienThuat | 0, BaoVeDongDoi: ct.BaoVeDongDoi | 0, TanCongSlotList: ct.TanCongSlotList || [] },
                Skill: n.Skill1,
                SkillLevel: info.SkillLevel,
                Passives: [n.Skill2, n.Skill3].filter(Boolean).map((v) => ({ code: v, level: info.SkillLevel })),
                VCList: [n.Skill1, n.Skill2, n.Skill3].filter(Boolean),
                VCSettings: []
              };
            });
            const mul = Math.pow(1 + (c.NPCHeSoTangChiSo || 0.05), info.NPCAi - 1);
            const foes = c.DanhSachNPC[info.NPCIdx].NPCs.map((e, i) => {
              const nm = info.NPCList[i] || info.NPCName;
              return {
                ...cfgNV(nm),
                HID: 101 + i,
                Name: nm,
                Costume: nm,
                Menh: Math.floor(e.Menh * mul),
                Ngoai: Math.floor(e.Ngoai * mul),
                ThanPhap: Math.floor(e.Than * mul),
                Noi: Math.floor(e.Khi * mul),
                PosX: Math.floor(i / 3),
                PosY: 1 + i % 3,
                AI: { ChienThuatStr: e.AIChienThuatStr },
                Skill: e.VoCong2,
                SkillLevel: info.SkillLevel,
                Passives: [e.NoiCong, e.BoPhap].filter(Boolean).map((v) => ({ code: v, level: info.SkillLevel })),
                VCList: [e.VoCong2, e.NoiCong, e.BoPhap].filter(Boolean),
                VCSettings: []
              };
            });
            const r = simulate(me, foes, { name1: db.user.Gamer.DisplayName, name2: "Quang Minh Dinh" });
            const win = r.win === 1, tang = info.NPCAi;
            log("== QMD tang", tang, "x" + mul.toFixed(2), "thang:", win);
            let pt = [];
            if (win) {
              pt = [["VP_TAY_TUY_DAN", 1 + Math.floor(tang / 10)], ["BAC", 1e4 * tang]].map(([cd, n]) => phatThuong(cd, n)).filter(Boolean);
              q.sv.best = Math.max(q.sv.best || 0, tang);
              info.NPCAi = tang + 1;
              info.IsLose = false;
              qmdDatNPC(info);
            } else {
              info.IsLose = true;
              qmdMoi(info);
            }
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, Battle: r.replay, PhanThuong: { ErrorCode: 0, ErrorMessage: null, PhanThuongList: pt, UpdateUserInfo: upAll() } });
          },
          RequestQMDGetChiTietNPC(ws) {
            const info = qmdRec().info, c = cfgQMD(), mul = Math.pow(1 + (c.NPCHeSoTangChiSo || 0.05), info.NPCAi - 1);
            const heroes = c.DanhSachNPC[info.NPCIdx].NPCs.map((e, i) => {
              const h = chiSo(newHero(100000002 + i, info.NPCList[i] || info.NPCName));
              h.Level = info.NVLevel;
              return h;
            });
            send(ws, "NotifyQMDGetChiTietNPC", {
              ...uiSach(),
              ErrorCode: 0,
              ErrorMessage: null,
              Gamer: { ...db.user.Gamer, ID: 0, DisplayName: "NPC trấn thủ tầng " + info.NPCAi },
              HeroList: heroes,
              DoiHinh: { ...db.user.DoiHinh, ListRaTran: heroes.map((h) => h.HID) }
            });
          },
          RequestQMDGetBXH(ws) {
            const q = qmdRec(), g = db.user.Gamer, moc = QMD_HANG[0];
            send(ws, "NotifyQMDGetBXH", { ErrorCode: 0, ErrorMessage: null, ListTop: [{
              DanhHieu: "1",
              Vip: g.Vip,
              Level: g.Level,
              GID: g.ID,
              Ten: g.DisplayName,
              DiemChienTich: q.sv.best || 0,
              PhanThuong: { ErrorCode: 0, ErrorMessage: null, PhanThuongList: [{ Name: "VP_BOI_DUONG_DAN", Count: moc[1], Level: 1, Loai: 4, ID: 0, Hero: false, TyLe: 0 }, { Name: "VP_TAY_TUY_DAN", Count: moc[2], Level: 1, Loai: 4, ID: 0, Hero: false, TyLe: 0 }, { Name: "", Count: moc[1], Level: 1, Loai: 1, ID: 0, Hero: false, TyLe: 0 }], UpdateUserInfo: null }
            }] });
          },
          // ---- Luan Kiem
          RequestGetLuanKiemInfo(ws) {
            const loi = lkKhoa();
            if (loi) return tbErr(ws, "NotifyGetLuanKiemInfo", loi);
            const r = lkResp();
            db.save();
            send(ws, "NotifyGetLuanKiemInfo", r);
          },
          RequestCapNhatDiemLuanKiem(ws) {
            const L = lkRec();
            db.save();
            send(ws, "NotifyCapNhatDiemLuanKiem", { ErrorCode: 0, ErrorMessage: null, Gamer: db.user.Gamer, LuanKiem: L });
          },
          RequestDauLuanKiem(ws, d) {
            const M = "NotifyDauLuanKiem", L = lkRec(), r = (d && d.BotID) | 0;
            {
              const loi = lkKhoa() || (doiTrong() ? LOI_DOI : "");
              if (loi) return tbErr(ws, M, loi);
            }
            if (!(db.user.LKsv.ds || []).includes(r)) return tbErr(ws, M, "Danh sách đã đổi, hãy chọn lại");
            if (L.LuotLuanKiem >= lkLuotVip(db.user.Gamer.Vip)) return tbErr(ws, M, "Hôm nay đã hết lượt luận kiếm");
            if (db.user.GiaTriThoiGian.TheLuc <= 0) return tbErr(ws, M, "Đã hết thể lực");
            db.user.GiaTriThoiGian.TheLuc -= 1;
            const b = lkBot(r), kq = lkDanh(b, b.mul);
            const win = kq.win === 1, cu = L.Hang;
            L.LuotLuanKiem += 1;
            if (win && r < L.Hang) {
              lkDoiCho(cu, r);
              L.Hang = r;
            }
            if (win && r === db.user.LKsv.thu) delete db.user.LKsv.thu;
            const bac = win ? 5e3 : 2e3;
            db.user.Gamer.Bac += bac;
            log("== LuanKiem hang", cu, "vs", r, "x" + b.mul.toFixed(2), "thang:", win, "-> hang", L.Hang);
            const info = lkResp();
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, LuanKiemInfo: info, BattleReplayData: kq.replay, EnemyID: b.gid, HangTruoc: cu, ExpMP: 0, ExpDeTu: 0, BacReward: bac, PhanThuong: null });
          },
          RequestDoiThuongLuanKiem(ws, d) {
            const M = "NotifyDoiThuongLuanKiem", L = lkRec(), loai = (d && d.DoiThuong) | 0, can = loai === 1 ? 1e4 : 1e3;
            if (lkKhoa()) return tbErr(ws, M, lkKhoa());
            if (L.DiemTichLuy < can) return tbErr(ws, M, `Cần tích đủ ${can} điểm để đổi thưởng.`);
            L.DiemTichLuy -= can;
            const pt = (loai === 1 ? [["VANG", 200], ["VP_LUAN_KIEM_LENH", 3]] : [["VP_LUAN_KIEM_LENH", 2], ["BAC", 2e4]]).map(([c, n]) => phatThuong(c, n)).filter(Boolean);
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, List: lkDoiThuong(L), PhanThuong: lkPT(pt) });
          },
          RequestNhanThuongLuanKiem(ws, d) {
            const M = "NotifyNhanThuongLuanKiem", L = lkRec(), bit = (d && d.Reward) | 0, moc = LK_MOC.find((x) => x[0] === bit);
            if (!moc || !(L.RewardTopMask & bit) || L.RewardTopMask & bit << 16) return tbErr(ws, M, "Chưa nhận được phần thưởng này");
            L.RewardTopMask |= bit << 16;
            const pt = [phatThuong("VP_BOI_DUONG_DAN", moc[2])];
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, List: lkDoiThuong(L), PhanThuong: lkPT(pt) });
          },
          // Tham ngo vo cong: dung cac vo cong khac nang cap vo cong dich (cong thuc theo ConfigManager.GetTileThamNgo cua client):
          // exp(vc) = VoCongHang<Hang>NangCapHeSo[Level-1]; ti le = min(1, (ThamNgoExp dich + tong exp vo cong dung) / exp(dich o cap Level+1)).
          // That bai: exp duoc tich vao ThamNgoExp cua vo cong dich (GUESS), thanh cong: len 1 cap, ThamNgoExp = 0.
          // Be quan de tu (Quang Minh Dinh): mo duyen tiem an (DuyenPhan[5]). Client chi liet ke de tu BeQuan 0, cap > 100, hang >= 3.
          // Gia Tay tuy dan: khong co trong config (GUESS 100). Request {VatPhamID, HeroID}, tra {updateInfo} (client: BeQuanResponse).
          RequestBeQuanDeTu(ws, d) {
            d = d || {};
            log("== BeQuan", JSON.stringify(d));
            const M = "NotifyBeQuanDeTu", GIA = 100, h = db.user.HeroList.find((x) => x.HID === (d.HeroID | 0)), c = h && cfgNV(h.Name);
            if (!h) return tbErr(ws, M, "Không có đệ tử này");
            if (h.BeQuan === 1) return tbErr(ws, M, "Đệ tử đã bế quan rồi");
            if ((h.Level || 1) <= 100 || (c.Hang || 1) < 3 || (c.DuyenPhan || []).length < 6) return tbErr(ws, M, "Đệ tử chưa đủ điều kiện bế quan (cấp trên 100, đệ tử hạng cao có duyên tiềm ẩn)");
            if (soVP("VatPhamTieuThuList", "VP_TAY_TUY_DAN") < GIA) return tbErr(ws, M, "Cần " + GIA + " Tẩy Tủy Đan");
            truVP("VatPhamTieuThuList", "VP_TAY_TUY_DAN", GIA);
            h.BeQuan = 1;
            db.save();
            log("== BeQuan", h.Name, "mo duyen tiem an:", c.DuyenPhan[5].TenHienThi);
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateInfo: { ...upAll(), ErrorCode: 0 } });
          },
          // Mo khoa vo cong (ScreenMoKhoa): 100 Mat Tin Giang Ho -> tham ngo duoc tu cap 9 len 10. Bi kip: VoCongData.Unlock = 1;
          // vo cong goc cua de tu (VoCongID 0, DeTuID): HeroData.UnlockVCDefault = 1. Client hien nut khi cap >= 9 va chua mo.
          RequestUnLockVoCong(ws, d) {
            d = d || {};
            const M = "NotifyUnLockVoCong", CAN = 100, L = db.user.VoCongList;
            const vc = (+d.VoCongID || 0) > 0 ? L.find((v) => v.ID === +d.VoCongID) : null;
            const hg = !vc && db.user.HeroList.find((x) => x.HID === +d.DeTuID);
            if (!vc && !hg) return tbErr(ws, M, "Không tìm thấy võ công này");
            if (vc ? vc.Unlock === 1 : hg.UnlockVCDefault === 1) return tbErr(ws, M, "Võ công đã được mở khóa");
            if (soVP("VatPhamTieuThuList", "VP_MAT_TIN_GIANG_HO") < CAN) return tbErr(ws, M, "Không đủ " + CAN + " Mật Tín Giang Hồ");
            truVP("VatPhamTieuThuList", "VP_MAT_TIN_GIANG_HO", CAN);
            if (vc) vc.Unlock = 1;
            else hg.UnlockVCDefault = 1;
            const ten = vc ? vc.Name : cfgNV(hg.Name).VoCongMacDinhStr;
            log("== MoKhoaVC", ten, vc ? "bi kip " + vc.ID : "goc de tu " + hg.HID);
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, VoCongName: ten, UpdateInfo: upAll() });
          },
          // Dot pha vo cong (ScreenDotPha, RMI TinhLuyenVoCong): doi pham _B (Ha) -> _A (Trung) -> _S (Thuong) -> _SS (Co Pho, chi hang 3),
          // giu cap. Ton so quyen ban _B cung vo cong theo ConfigManager.GetSoQuyenCanTinhLuyen (hang 2: B 2, A 3; hang 3: B 1, A 2, S 2);
          // len Co Pho them 500 Co Pho Tan Quyen.
          RequestTinhLuyenVoCong(ws, d) {
            d = d || {};
            const M = "NotifyTinhLuyenVoCong", L = db.user.VoCongList, vc = L.find((v) => v.ID === +d.VoCongID);
            if (!vc) return tbErr(ws, M, "Không tìm thấy võ công này");
            const c = cfgVC()[vc.Name] || {}, hang = c.Hang || 1, goc = vc.Name.replace(/_(B|A|S|SS)$/, "");
            const moi = /_B$/.test(vc.Name) ? goc + "_A" : /_A$/.test(vc.Name) ? goc + "_S" : /_S$/.test(vc.Name) && hang === 3 ? goc + "_SS" : null;
            if (!moi || !cfgVC()[moi]) return tbErr(ws, M, "Võ công đã đạt phẩm cao nhất");
            const can = hang === 2 ? { B: 2, A: 3 }[vc.Name.slice(-1)] || 0 : hang === 3 ? { B: 1, A: 2, S: 2 }[vc.Name.slice(-1)] || 0 : 0;
            if (!can) return tbErr(ws, M, "Võ công này không đột phá được");
            const ids = [...new Set((d.listVoCongSuDung || []).map(Number).filter((id) => id !== vc.ID))];
            const dung = ids.map((id) => L.find((v) => v.ID === id)).filter((v) => v && v.Name === goc + "_B" && !(v.HID > 0));
            if (dung.length < can) return tbErr(ws, M, "Cần " + can + " quyển " + ((cfgVC()[goc + "_B"] || {}).TenHienThi || goc) + " (chưa trang bị cho đệ tử)");
            const coPho = moi.endsWith("_SS") ? 500 : 0;
            if (coPho && soVP("VatPhamTieuThuList", "VP_CO_PHO_TAN_QUYEN") < coPho) return tbErr(ws, M, "Không đủ " + coPho + " Cổ Phổ Tàn Quyển");
            if (coPho) truVP("VatPhamTieuThuList", "VP_CO_PHO_TAN_QUYEN", coPho);
            const bo = new Set(dung.slice(0, can).map((v) => v.ID));
            db.user.VoCongList = L.filter((v) => !bo.has(v.ID));
            const cu = vc.Name;
            vc.Name = moi;
            log("== DotPhaVC", cu, "->", moi, "ton", can, "quyen", coPho ? "+ " + coPho + " Co Pho" : "");
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, VoCongName: moi, NewLevel: vc.Level, OldLevel: vc.Level, UpdateInfo: upAll() });
          },
          RequestThamNgoVoCong(ws, d) {
            d = d || {};
            const M = "NotifyThamNgoVoCong", L = db.user.VoCongList, o = cfgOT();
            const hs = (name) => o["VoCongHang" + Math.min(3, Math.max(1, (cfgVC()[name] || {}).Hang || 1)) + "NangCapHeSo"] || [];
            d.VoCongID = +d.VoCongID || 0;
            d.DeTuID = +d.DeTuID || 0;
            const coVC = d.VoCongID > 0 && L.some((v) => v.ID === d.VoCongID);
            const hg = !coVC && db.user.HeroList.find((x) => x.HID === d.DeTuID);
            const vc = hg ? { ID: 0, HID: hg.HID, Name: cfgNV(hg.Name).VoCongMacDinhStr, Level: hg.VoCong1Level || 1, ThamNgoExp: hg.VoCong1ThamNgoExp || 0 } : L.find((v) => v.ID === d.VoCongID);
            if (!vc || !vc.Name) {
              log("!! ThamNgo khong thay vo cong", JSON.stringify(d), "ID co:", L.map((v) => v.ID).join(","));
              return send(ws, M, { ErrorCode: 1, ErrorMessage: "Không tìm thấy võ công này trên máy chủ. Thoát ra vào lại màn Võ công rồi thử lại.", UpdateInfo: upAll() });
            }
            const bang = hs(vc.Name);
            if (vc.Level >= bang.length) return tbErr(ws, M, "Võ công đã đạt cấp tối đa");
            if (vc.Level >= 9 && !(hg ? hg.UnlockVCDefault === 1 : vc.Unlock === 1)) return tbErr(ws, M, "Võ công cấp 9 cần Mở khóa (100 Mật Tín Giang Hồ) mới tham ngộ lên cấp 10");
            const ids = [...new Set((d.listVoCongSuDung || []).filter((id) => id !== vc.ID))];
            const dung = ids.map((id) => L.find((v) => v.ID === id));
            if (!dung.length || dung.some((v) => !v)) return tbErr(ws, M, "Chưa chọn võ công để tham ngộ");
            if (dung.some((v) => v.HID > 0)) return tbErr(ws, M, "Võ công đang được đệ tử sử dụng, hãy tháo ra trước");
            const tong = (vc.ThamNgoExp || 0) + dung.reduce((a, v) => a + (hs(v.Name)[v.Level - 1] || 0), 0);
            const can = bang[vc.Level], tile = Math.min(1, tong / can), cu = vc.Level;
            for (const v of dung) L.splice(L.indexOf(v), 1);
            if (Math.random() < tile) {
              vc.Level += 1;
              vc.ThamNgoExp = 0;
            } else vc.ThamNgoExp = tong;
            if (hg) {
              hg.VoCong1Level = vc.Level;
              hg.VoCong1ThamNgoExp = vc.ThamNgoExp;
            }
            const h = vc.HID > 0 && db.user.HeroList.find((x) => x.HID === vc.HID);
            if (h) chiSo(h);
            log("== ThamNgo", vc.Name, cu, "->", vc.Level, "tile", tile.toFixed(2), "dung", dung.length);
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, VoCongName: vc.Name, NewLevel: vc.Level, OldLevel: cu, UpdateInfo: upAll() });
          },
          // Dung vat pham trong Tay nai. d = {ID, Count (0 = 1 lan), parameter (HID khi chon de tu)}.
          RequestUseCustomItem(ws, d) {
            const M = "NotifyUseCustomItem", x = db.user.VatPhamTieuThuList.find((v) => v.ID === (d && d.ID));
            if (!x || x.Quantity < 1) return tbErr(ws, M, "Không đủ vật phẩm");
            const n = Math.max(1, Math.min(x.Quantity, d.Count | 0 || 1)), ten = x.Name, g = db.user.Gamer;
            const pt = [];
            if (ten === "VP_LUAN_KIEM_LENH") {
              const L = lkRec();
              if (lkKhoa()) return tbErr(ws, M, lkKhoa());
              if (L.LuotLuanKiem < 3 * n) return tbErr(ws, M, LK_CON);
              L.LuotLuanKiem -= 3 * n;
            } else if (ten === "VP_LINH_DAN_1" || ten === "VP_HOA_THAN_DAN") {
              const h = db.user.HeroList.find((v) => v.HID === +d.parameter);
              if (!h) return tbErr(ws, M, "Chưởng môn hãy chọn đệ tử.");
              if (h.Level >= nvMaxLv() && (h.Exp || 0) >= h.MaxExp) return tbErr(ws, M, "Đệ tử đã đạt cấp tối đa.");
              h.Exp = (h.Exp || 0) + n * (ten === "VP_HOA_THAN_DAN" ? 1e6 : VP_LINH_DAN_EXP);
              while (h.Level < nvMaxLv() && h.Exp >= h.MaxExp) {
                h.Exp -= h.MaxExp;
                h.Level += 1;
                chiSo(h);
              }
              if (h.Level >= nvMaxLv()) h.Exp = Math.min(h.Exp, h.MaxExp);
            } else if (ten === "VP_LINH_DAN_2") {
              g.Exp += n * VP_TIEN_DAN_EXP;
              while (g.Level < EXP_MP.length && g.Exp >= g.ExpMax) {
                g.Exp -= g.ExpMax;
                g.Level += 1;
                g.ExpMax = EXP_MP[g.Level - 1];
                g.Vang += Math.max(g.Level, 20);
                g.Bac += 10 * g.Level ** 3 + 5e3;
              }
              if (g.Level >= EXP_MP.length) g.Exp = Math.min(g.Exp, g.ExpMax);
            } else if (ten === "VP_GA_QUAY") db.user.GiaTriThoiGian.TheLuc += 8 * n;
            else if (ten === "VP_CUSTOM_1") {
              for (let k = 0; k < n; k++) pt.push(phatThuong(["VP_NGOC_DO", "VP_NGOC_XANH", "VP_NGOC_VANG", "VP_NGOC_TIM"][rInt(0, 3)], rInt(5, 20)));
            } else if (/^VP_CUSTOM_[2-5]$|^VP_BANH_CHUNG$|^VP_RUONG_THAN_BI$/.test(ten)) {
              for (let k = 0; k < n; k++) {
                const [code, c] = chonTrongSo(HOP_ROI.VP_HOP_VANG, (y) => y[0])[1]();
                pt.push(phatThuong(code, c));
              }
            } else return tbErr(ws, M, "Vật phẩm này chưa dùng được");
            truVP("VatPhamTieuThuList", ten, n);
            log("== dung", ten, "x" + n, d.parameter || "");
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, PhanThuong: ptResp(pt), VatPhamName: ten });
          },
          RequestBuyVatPham(ws, d) {
            const M = "NotifyBuyVatPham", ten = d && d.name, n = Math.floor(d && d.count || 0), c = cfgVP()[ten], g = db.user.Gamer;
            if (!c || !c.BanTrongShop || !(c.GiaVang > 0)) return tbErr(ws, M, "Vật phẩm này không bán");
            if (!(n >= 1 && n <= 9999)) return tbErr(ws, M, "Số lượng không hợp lệ");
            if (g.Vang < c.GiaVang * n) return tbErr(ws, M, "Không đủ vàng");
            g.Vang -= c.GiaVang * n;
            themVP("VatPhamTieuThuList", ten, n);
            log("== mua", ten, "x" + n, "-" + c.GiaVang * n, "vang");
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, UpdateInfo: { ErrorCode: 0, ...uiSach() } });
          },
          // ---- Hoat dong hang ngay + S.Kien (the luc, tham bai, thang cap, dang nhap) ----
          RequestUpdateDailyActivities(ws, d) {
            send(ws, "NotifyUpdateDailyActivities", ptResp([]));
          },
          RequestDailyActivitiesInfo(ws) {
            const g = db.user.Gamer, c = cfgOT().HoatDongDailyConfig || { ListHoatDong: [], ListPhanThuong: [] };
            send(ws, "NotifyDailyActivitiesInfo", {
              ErrorCode: 0,
              ErrorMessage: null,
              ListPhanThuong: c.ListPhanThuong,
              ListHoatDong: c.ListHoatDong.filter((h) => hdnMo(h.KeyLog)).map((h) => ({ ...h, Ma: HDN[h.KeyLog], DuCap: g.Level >= h.LevelReq, DaLam: g.GhiChuTrongNgay.includes(h.KeyLog), DaNhan: g.GhiChuTrongNgay.includes(h.KeyLog + "(x)") }))
            });
          },
          RequestThuongDailyActivities(ws, d) {
            const M = "NotifyThuongDailyActivities", g = db.user.Gamer, k = hdKey(d), cf = cfgOT().HoatDongDailyConfig || { ListHoatDong: [], ListPhanThuong: [] };
            const hd = cf.ListHoatDong.find((h) => h.KeyLog === k);
            if (!hd || !hdnMo(k)) return tbErr(ws, M, "Hoạt động này chưa mở");
            if (g.Level < hd.LevelReq) return tbErr(ws, M, "Môn phái cần cấp " + hd.LevelReq);
            if (!g.GhiChuTrongNgay.includes(k)) return tbErr(ws, M, "Chưa thực hiện");
            if (g.GhiChuTrongNgay.includes(k + "(x)")) return tbErr(ws, M, "Đã nhận thưởng");
            g.GhiChuTrongNgay = g.GhiChuTrongNgay.replace(k, k + "(x)");
            const it = cf.ListPhanThuong[Math.floor(Math.random() * cf.ListPhanThuong.length)];
            const pt = phatTuCfg(it.Name === "KNB" ? { ...it, Name: "", Loai: 1 } : it.Name === "BAC" ? { ...it, Name: "", Loai: 0 } : it);
            log("== thuong hoat dong", k, it.Name, "x" + it.Count);
            db.save();
            send(ws, M, ptResp([pt]));
          },
          RequestHoiTheLuc(ws) {
            const M = "NotifyHoiTheLuc", g = db.user.Gamer, h = (/* @__PURE__ */ new Date()).getUTCHours(), co = h === 12 ? "HoiTheLuc1;" : h === 18 ? "HoiTheLuc2;" : "";
            if (!co) return tbErr(ws, M, "Chưa đến giờ ăn gà");
            if (g.GhiChuTrongNgay.includes(co)) return tbErr(ws, M, "Đã ăn gà rồi");
            const n = 50;
            g.GhiChuTrongNgay += co;
            db.user.GiaTriThoiGian.TheLuc = (db.user.GiaTriThoiGian.TheLuc || 0) + n;
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, UpdateInfo: { ...upAll(), GiaTriThoiGian: db.user.GiaTriThoiGian }, SoTheLucNhanDuoc: n });
          },
          RequestCaoNhan(ws, d) {
            const M = "NotifyCaoNhan", g = db.user.Gamer, L = g.KyNgoCaoNhan || [], i = (d && d.CaoNhanIndex) | 0, x = L[i], hau = !!(d && d.IsHauTa);
            if (!x) return tbErr(ws, M, "Cao nhân đã rời đi");
            if (Date.parse(x.Time + "Z") > Date.now() + 2e3) return tbErr(ws, M, "Chưa hết thời gian chờ");
            if (hau && !truVP("VatPhamTieuThuList", "VP_BINH_RUOU", 1)) return tbErr(ws, M, "Cần 1 Bình Rượu");
            const exp = x.Exp * (hau ? 2 : 1);
            deTuExp(exp);
            L.splice(i, 1);
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, CaoNhanIndex: i, Exp: exp, UpdateUserInfo: knUp() });
          },
          RequestBanDo(ws, d) {
            const M = "NotifyBanDo", g = db.user.Gamer, L = g.KyNgoBanDo || [], i = (d && d.BanDoIndex) | 0, x = L[i], k = d && d.IsNhanDoi ? 2 : 1;
            if (!x) return tbErr(ws, M, "Không có bản đồ này");
            if (Date.parse(x.Time + "Z") > Date.now() + 2e3) return tbErr(ws, M, "Chưa tìm được kho báu");
            if (k === 2 && !truVP("VatPhamTieuThuList", "VP_BAN_DO_KHO_BAU", 1)) return tbErr(ws, M, "Cần 1 Bản Đồ Kho Báu");
            const l = x.Loai | 0, pt = [phatThuong("BAC", g.Level * [1250, 2500, 5e3, 1e4][l] * k)];
            if (l >= 1) pt.push(phatThuong("VP_BOI_DUONG_DAN", [0, 10, 20, 40][l] * k));
            if (l >= 2) pt.push(phatThuong(mvcNgauNhien(), (l - 1) * k));
            if (l >= 3) pt.push(phatThuong("VP_HOP_VANG", k));
            L.splice(i, 1);
            db.save();
            send(ws, M, ptResp(pt));
          },
          RequestThuongNhan(ws, d) {
            const M = "NotifyThuongNhan", g = db.user.Gamer, L = g.KyNgoThuongNhan || [], i = (d && d.ThuongNhanIndex) | 0, x = L[i];
            if (!x || Date.parse(x.GioDi + "Z") < Date.now()) return tbErr(ws, M, "Thương nhân đã rời đi");
            let pt;
            if (d && d.MuaNgay) {
              if (g.Vang < x.Gia) return tbErr(ws, M, "Không đủ vàng");
              g.Vang -= x.Gia;
              pt = phatThuong(x.TenVP, 1);
            } else pt = Math.random() < 0.5 ? phatThuong("VP_BOI_DUONG_DAN", 10) : phatThuong("BAC", g.Level * 1250);
            L.splice(i, 1);
            db.save();
            send(ws, M, ptResp([pt]));
          },
          RequestBangHuu(ws, d) {
            const M = "NotifyBangHuu", g = db.user.Gamer, L = g.KyNgoBangHuu || [], i = (d && d.BangHuuIndex) | 0, x = L[i], thu = !!(d && d.IsThuPhuc);
            if (!x || Date.parse(x.Time + "Z") < Date.now()) return tbErr(ws, M, "Bằng hữu đã rời đi");
            let n = 5;
            if (thu) {
              if (g.Vang < x.Gia) return tbErr(ws, M, "Không đủ vàng");
              g.Vang -= x.Gia;
              if (db.user.HeroList.some((h) => h.Name === x.Ten)) n = TAN_HON_TRUNG;
              else {
                themDeTu(x.Ten);
                n = 0;
              }
            }
            if (n) themTanHon(x.Ten, n);
            L.splice(i, 1);
            db.save();
            log("== Bang huu", x.Ten, thu ? "chieu nap" : "moi ruou", n);
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, UpdateUserInfo: knUp(), TenNV: x.Ten, Count: n });
          },
          RequestKyNgoThamBai(ws) {
            const M = "NotifyKyNgoThamBai", g = db.user.Gamer, t = db.user.GiaTriThoiGian;
            if (g.Level < 7) return tbErr(ws, M, "Môn phái cần cấp 7 để tham bái kiếm thần");
            if (g.GhiChuTrongNgay.includes("KyNgoThamBai;")) return tbErr(ws, M, "Hôm nay đã tham bái");
            g.GhiChuTrongNgay += "KyNgoThamBai;";
            t.ThamBaiCount = (t.ThamBaiCount || 0) + 1;
            let out = [];
            if (t.ThamBaiCount >= 3) {
              t.ThamBaiCount = 0;
              out = [phatThuong("VANG", 100), phatThuong("VP_BOI_DUONG_DAN", 50), phatThuong(vcNgauNhien(), 1)];
            }
            log("== tham bai", t.ThamBaiCount);
            db.save();
            const r = ptResp(out);
            r.UpdateUserInfo.GiaTriThoiGian = t;
            send(ws, M, r);
          },
          RequestLenCapNhanThuong(ws, d) {
            const M = "NotifyLenCapNhanThuong", g = db.user.Gamer, m = (cfgOT().LenCapNhanThuong || [])[(d && d.Idx) | 0];
            if (!m) return tbErr(ws, M, "Không có mốc này");
            if (g.Level < m.CapYeuCau) return tbErr(ws, M, "Chưa đủ cấp");
            const co = "ThuongLenLvl" + m.CapYeuCau + ";";
            if (g.GhiChu.includes(co)) return tbErr(ws, M, "Đã nhận mốc này");
            g.GhiChu += co;
            const out = m.PhanThuong.map(phatTuCfg);
            log("== thuong len cap", m.CapYeuCau);
            db.save();
            send(ws, M, ptResp(out));
          },
          RequestDangNhapNhanThuong(ws, d) {
            const M = "NotifyDangNhapNhanThuong", g = db.user.Gamer, ds = cfgOT().DangNhapNhanThuong || [];
            const n = Math.floor(Date.now() / 864e5) - Math.floor(Date.parse(db.user.GiaTriThoiGian.registerTime + "Z") / 864e5);
            if (((d && d.Idx) | 0) !== n || !ds[n]) return tbErr(ws, M, "Chưa đến ngày nhận");
            if (g.GhiChuTrongNgay.includes("DangNhapNhanThuong;")) return tbErr(ws, M, "Hôm nay đã nhận");
            g.GhiChuTrongNgay += "DangNhapNhanThuong;";
            const out = ds[n].PhanThuong.map(phatTuCfg);
            log("== thuong dang nhap ngay", n);
            db.save();
            send(ws, M, ptResp(out));
          },
          RequestOpenHop(ws, d) {
            const M = "NotifyOpenHop", L = db.user.VatPhamTieuThuList, n = Math.max(1, Math.min(100, (d && d.Count) | 0 || 1));
            const hop = L.find((v) => v.ID === (d && d.HopID)), key = L.find((v) => v.ID === (d && d.KeyID));
            if (!hop || !HOP_ROI[hop.Name]) return tbErr(ws, M, "Không có hộp này");
            if (!key || key.Name !== hop.Name + "_KEY") return tbErr(ws, M, "Không có chìa khóa");
            if (hop.Quantity < n || key.Quantity < n) return tbErr(ws, M, "Không đủ hộp hoặc chìa khóa");
            const ten = hop.Name;
            truVP("VatPhamTieuThuList", ten, n);
            truVP("VatPhamTieuThuList", ten + "_KEY", n);
            const out = [];
            for (let i = 0; i < n; i++) {
              const [code, c] = chonTrongSo(HOP_ROI[ten], (x) => x[0])[1]();
              out.push(phatThuong(code, c));
            }
            log("== mo hop", ten, "x" + n, out.filter(Boolean).map((x) => (x.Name || "BAC") + "x" + x.Count).join(","));
            db.save();
            send(ws, M, ptResp(out));
          },
          RequestUseRuongThan(ws, d) {
            const M = "NotifyUseRuongThan", x = db.user.VatPhamTieuThuList.find((v) => v.ID === (d && d.RuongThanID)), n = Math.max(1, (d && d.Count) | 0);
            const ds = x && (cfgOT().HopThanList || {})[x.Name];
            if (!ds) return tbErr(ws, M, "Không có rương này");
            if (!ds.includes(d.BauVatName)) return tbErr(ws, M, "Báu vật không hợp lệ");
            if (!truVP("VatPhamTieuThuList", x.Name, n)) return tbErr(ws, M, "Không đủ rương");
            const pt = phatThuong(d.BauVatName, n);
            log("== ruong than", x.Name, d.BauVatName, "x" + n);
            db.save();
            send(ws, M, ptResp([pt]));
          },
          RequestUseTuiThan(ws, d) {
            const M = "NotifyUseTuiThan", x = db.user.VatPhamTieuThuList.find((v) => v.ID === (d && d.TuiThanID)), n = Math.max(1, (d && d.Count) | 0);
            const cf = x && (cfgOT().TuiThanList || []).find((t) => t.CodeName === x.Name), it = cf && cf.PhanThuongList[d.indexPT | 0];
            if (!it) return tbErr(ws, M, "Không có túi này");
            if (!truVP("VatPhamTieuThuList", x.Name, n)) return tbErr(ws, M, "Không đủ túi");
            const pt = phatTuCfg({ ...it, Count: it.Count * n });
            log("== tui than", x.Name, it.Name, "x" + n);
            db.save();
            send(ws, M, ptResp([pt]));
          },
          RequestGetTayVucInfo(ws) {
            const tv = tvRec();
            db.save();
            send(ws, "NotifyGetTayVucInfo", tvResp(tv));
          },
          RequestMuaDoTayVuc(ws, d) {
            const M = "NotifyMuaDoTayVuc", tv = tvRec(), x = tv.ds[(d && d.SlotIdx) | 0], g = db.user.Gamer;
            if (!x || x.mua) return tbErr(ws, M, "Món này đã bán");
            if (g.Vang < x.gia) return tbErr(ws, M, "Không đủ vàng");
            g.Vang -= x.gia;
            x.mua = true;
            const pt = phatThuong(x.code, x.n);
            log("== Tay Vuc mua", x.code, "x" + x.n, "-" + x.gia, "vang");
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, UpdateTayVucInfo: tvResp(tv), PhanThuongResponse: ptResp([pt]) });
          },
          RequestBuyLeBao(ws, d) {
            const M = "NotifyBuyLeBao", ten = d && d.name, gv = cfgGV().find((x) => x.CodeName === ten), g = db.user.Gamer;
            if (!gv) return tbErr(ws, M, "Không có lễ bao này");
            if (g.Vip < (+ten.replace("GV_VIP", "") || 0)) return tbErr(ws, M, "Chưa đủ VIP");
            if ((g.GhiChu || "").includes(ten + ";")) return tbErr(ws, M, "Lễ bao này đã mua");
            if (g.Vang < gv.GiaMua) return tbErr(ws, M, "Không đủ vàng");
            g.Vang -= gv.GiaMua;
            g.GhiChu = (g.GhiChu || "") + ten + ";";
            const out = gv.DanhSachItem.map(phatTuCfg);
            log("== le bao", ten, "-" + gv.GiaMua, "vang");
            db.save();
            send(ws, M, ptResp(out));
          },
          RequestBuyVatPhamAndUse(ws, d) {
            const M = "NotifyBuyVatPhamAndUse", ten = d && d.VatPhamName, g = db.user.Gamer;
            if (ten === "VP_GA_QUAY") {
              g.GhiChuTrongNgay = g.GhiChuTrongNgay || "";
              const c2 = +((g.GhiChuTrongNgay.match(/MuaGaKNB(\d+);/) || [])[1] || 0), v = g.Vip | 0, n = c2 + 1;
              const toiDa = v < 0 ? 1 : v < 5 ? 2 : v < 7 ? 6 : v < 10 ? 15 : 45, gia2 = n < 2 ? 15 : n < 6 ? 35 : n < 15 ? 10 + n * 5 : n * 10 - 60;
              if (c2 >= toiDa) return tbErr(ws, M, "Đã hết lượt mua gà hôm nay");
              if (g.Vang < gia2) return tbErr(ws, M, "Không đủ vàng");
              g.Vang -= gia2;
              db.user.GiaTriThoiGian.TheLuc = (db.user.GiaTriThoiGian.TheLuc || 0) + 8;
              g.GhiChuTrongNgay = g.GhiChuTrongNgay.replace(/MuaGaKNB\d+;/g, "") + "MuaGaKNB" + String(n).padStart(2, "0") + ";";
              db.save();
              return send(ws, M, { ErrorCode: 0, ErrorMessage: null, PhanThuong: { ErrorCode: 0, ErrorMessage: null, PhanThuongList: [], UpdateUserInfo: { ...upAll(), GiaTriThoiGian: db.user.GiaTriThoiGian } }, VatPhamName: ten });
            }
            if (ten !== "VP_LUAN_KIEM_LENH") return tbErr(ws, M, "Vat pham nay chua mua duoc");
            const L = lkRec(), c = lkDaMua(), gia = lkGiaMua(c);
            if (lkKhoa()) return tbErr(ws, M, lkKhoa());
            if (L.LuotLuanKiem < 3) return tbErr(ws, M, LK_CON);
            if (g.Vang < gia) return tbErr(ws, M, "Không đủ vàng");
            g.Vang -= gia;
            L.LuotLuanKiem -= 3;
            g.GhiChuTrongNgay = g.GhiChuTrongNgay.replace(/MuaLuanKiemKNB\d+;/g, "") + "MuaLuanKiemKNB" + String(c + 1).padStart(2, "0") + ";";
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, PhanThuong: lkPT([]), VatPhamName: ten });
          },
          RequestXemThongTinMonPhai(ws, d) {
            const gid = (d && d.TargetGID) | 0, M = "NotifyXemThongTinMonPhai";
            if (gid < 1e6) return send(ws, M, { ErrorCode: 0, ErrorMessage: null, ...uiSach() });
            const b = gid >= BC_ID0 ? bcBot(gid) : lkBot(gid - 1e6), heroes = b.nv.map((c, i) => chiSo({ ...newHero(i + 1, c), Level: b.level }));
            send(ws, M, {
              ...uiSach(),
              ErrorCode: 0,
              ErrorMessage: null,
              Gamer: { ...db.user.Gamer, ID: gid, DisplayName: b.name, Level: b.level },
              HeroList: heroes,
              DoiHinh: { ...db.user.DoiHinh, ListRaTran: heroes.map((h) => h.HID) }
            });
          },
          // ---- Huyet Chien (Hac Moc Nhai)
          RequestHuyetChienInfo(ws) {
            const loi = hcKhoa();
            if (loi) return tbErr(ws, "NotifyHuyetChienInfo", loi);
            const hc = hcRec();
            db.save();
            send(ws, "NotifyHuyetChienInfo", hcResp(hc));
          },
          RequestStartHuyetChien(ws) {
            const M = "NotifyStartHuyetChien", hc = hcRec(), loi = hcKhoa() || (doiTrong() ? LOI_DOI : "");
            if (loi) return tbErr(ws, M, loi);
            if (hc.ngay === hcNgay()) return tbErr(ws, M, "Hôm nay đã hết lượt leo Hắc Mộc Nhai, mai quay lại");
            const pt = hcKetThuc(hc);
            hc.ngay = hcNgay();
            Object.assign(hc.doc, { Level: 0, Luot: (hc.doc.Luot || 0) + 1 });
            hcBocDoiThu(hc);
            db.save();
            log("== HuyetChien bat dau");
            send(ws, M, hcResp(hc, { ThuongTuNhan: pt }));
          },
          RequestKetThucHuyetChien(ws) {
            const M = "NotifyKetThucHuyetChien", hc = hcRec(), loi = hcKhoa();
            if (loi) return tbErr(ws, M, loi);
            if (hc.doc.Level < 0) return send(ws, M, hcResp(hc));
            hc.ngay = hcNgay();
            const pt = hcKetThuc(hc);
            db.save();
            send(ws, M, hcResp(hc, { ThuongTuNhan: pt }));
          },
          RequestDanhHuyetChien(ws, d) {
            var _a, _b;
            const M = "NotifyDanhHuyetChien", hc = hcRec(), doc = hc.doc, cls = (d && d.OpponentClass) | 0;
            {
              const loi = hcKhoa() || (doiTrong() ? LOI_DOI : "");
              if (loi) return tbErr(ws, M, loi);
            }
            if (doc.Level < 0 || !doc.IsAlive || !doc.TangThuocTinh || !HC_LOAI[cls]) return tbErr(ws, M, "Chưa đánh được lúc này");
            hc.ngay = hcNgay();
            const c = cfgHC(), [k, kh, goc] = HC_LOAI[cls], team = c.NPCTeams[((_a = hc.sv.team) == null ? void 0 : _a[cls]) ?? 0];
            const { simulate } = require_battle();
            const me = doiMinh();
            for (const u of me) {
              u.Menh *= 1 + doc.TangMenh / 100;
              u.Ngoai *= 1 + doc.TangNgoai / 100;
              u.ThanPhap *= 1 + doc.TangThanPhap / 100;
              u.Noi *= 1 + doc.TangKhi / 100;
            }
            const goc0 = doiMinh(), tb = (f) => goc0.reduce((a, u) => a + (u[f] || 0), 0) / Math.max(1, goc0.length);
            const mul = goc * Math.pow(c["HeSoCanBangNPC" + kh] || 1.03, doc.Level) * (team.TinhAnh ? 1.2 : 1);
            const foes = team.DoiHinh.slice(0, Math.max(1, me.length)).map((h, i) => ({
              ...cfgNV(h.CodeName),
              HID: 101 + i,
              Name: h.CodeName,
              Costume: h.CodeName,
              Menh: tb("Menh") * mul,
              Ngoai: tb("Ngoai") * mul,
              ThanPhap: tb("ThanPhap") * mul,
              Noi: tb("Noi") * mul,
              PosX: Math.floor(i / 3),
              PosY: 1 + i % 3
            }));
            const r = simulate(me, foes, { name1: db.user.Gamer.DisplayName, name2: "Hắc Mộc Nhai" });
            const win = r.win === 1;
            log("== HuyetChien ai", doc.Level + 1, "loai", k, "x" + mul.toFixed(2), "thang:", win);
            if (win) {
              const sao = ((_b = doc["DoiThu" + k]) == null ? void 0 : _b.SaoReward) || 1;
              doc.Level += 1;
              doc.SaoDatDuoc += sao;
              doc.SaoDangCo += sao;
              if (doc.Level > doc.BestLevel || doc.Level === doc.BestLevel && doc.SaoDatDuoc > doc.BestSao) {
                doc.BestLevel = doc.Level;
                doc.BestSao = doc.SaoDatDuoc;
              }
              ttCapNhat();
              const cho = new Map(doc.NhanThuong ? [] : hc.sv.cho || []);
              for (const [c2, n] of [["BAC", HC_BAC * doc.Level]].concat(doc.Level % 5 === 0 ? [["VANG", HC_VANG]] : [])) cho.set(c2, (cho.get(c2) || 0) + n);
              hc.sv.cho = [...cho];
              doc.NhanThuong = false;
              if (doc.Level % 3 === 0) {
                const cs = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
                Object.assign(doc, { TangThuocTinh: false, TangThuocTinh1: cs[0], TangThuocTinh2: cs[1], TangThuocTinh3: cs[2] });
              }
              hcBocDoiThu(hc);
            } else doc.IsAlive = false;
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, HuyetChienInfo: hcResp(hc), Battle: r.replay, PhanThuong: null });
          },
          RequestHuyetChienTangThuocTinh(ws, d) {
            const M = "NotifyHuyetChienTangThuocTinh", hc = hcRec(), doc = hc.doc, c = cfgHC(), cs = d ? d.Chiso : 4;
            if (doc.TangThuocTinh) return send(ws, M, hcResp(hc));
            const i = [1, 2, 3].reverse().find((j) => doc["TangThuocTinh" + j] === cs);
            if (i && doc.SaoDangCo >= c["SaoChiSo" + i]) {
              doc.SaoDangCo -= c["SaoChiSo" + i];
              doc["Tang" + HC_CS[cs]] += c["PhanTramBuff" + i];
              log("== HuyetChien buff", HC_CS[cs], "+" + c["PhanTramBuff" + i] + "%");
            } else if (i) return tbErr(ws, M, "Chưa đủ sao");
            doc.TangThuocTinh = true;
            db.save();
            send(ws, M, hcResp(hc));
          },
          RequestHoiSinhHuyetChien(ws) {
            const M = "NotifyHoiSinhHuyetChien", hc = hcRec(), doc = hc.doc;
            if (doc.IsAlive) return send(ws, M, hcResp(hc));
            if ((hc.sv.hoiSinh || 0) >= HC_HOI_SINH_MAX) return tbErr(ws, M, "Đã hết " + HC_HOI_SINH_MAX + " lần hồi sinh của lượt leo này");
            const gia = hcGiaHoiSinh(hc);
            if (db.user.Gamer.Vang < gia) return tbErr(ws, M, "Không đủ vàng");
            hc.ngay = hcNgay();
            db.user.Gamer.Vang -= gia;
            hc.sv.hoiSinh = (hc.sv.hoiSinh || 0) + 1;
            doc.IsAlive = true;
            db.save();
            send(ws, M, hcResp(hc));
          },
          RequestNhanThuongHuyetChien(ws) {
            const M = "NotifyNhanThuongHuyetChien", hc = hcRec();
            const pt = hcNhan(hc);
            db.save();
            send(ws, M, hcResp(hc, { PhanThuong: { ErrorCode: 0, ErrorMessage: null, PhanThuongList: pt, UpdateUserInfo: upAll() } }));
          },
          RequestGetTopHuyetChien(ws) {
            const doc = hcRec().doc, g = db.user.Gamer, h0 = db.user.HeroList.find((x) => x.HID === db.user.DoiHinh.ListRaTran.find((h) => h > 0));
            send(ws, "NotifyGetTopHuyetChien", { ErrorCode: 0, ErrorMessage: null, TopList: [{
              GID: 1,
              Name: g.DisplayName,
              CodeName: h0 ? h0.Name : "",
              Level: g.Level,
              VuotAi: doc.BestLevel,
              Sao: doc.BestSao,
              NgayVaoBang: 1
            }] });
          },
          // ---- Danh Son (Cam Dia): cam dia i mo khi qua Giang Ho i+9. Moi lan danh 3 tang noi tiep, thua thi dung.
          // Qua du 3 tang thi mo 9 o thuong (LuotMoThuong = bitmask). Vuot Ai = lam lai tu tang 1 (GiaResetDanhSon vang).
          RequestDanhSonInfo(ws) {
            const O = cfgOT(), L = Array.from({ length: Math.max(0, dsSo()) }, (_, i) => {
              const cd = cfgDS()[i], r = db.user.DanhSon.find((x) => x.DanhSonIdx === i) || { VuotAi: 0, LuotMoThuong: 0 }, n = dsDaMo(cd, r);
              return { DanhSonIdx: i, Ten: cd.TenHienThi, Ai: i + 10, Mo: !dsKhoa(i), VuotAi: r.VuotAi, LuotMoThuong: r.LuotMoThuong, MienPhi: Math.max(0, 3 - n), GiaMo: dsGiaMo(n), GiaMoHet: O.GiaMoTatCaDanhSon || 250, GiaLamLai: O.GiaResetDanhSon || 20 };
            });
            send(ws, "NotifyDanhSonInfo", { ErrorCode: 0, ErrorMessage: null, ListCamDia: L });
          },
          RequestDanhDanhSon(ws, d) {
            danhSon(ws, d, false);
          },
          RequestVuotAiDanhSon(ws, d) {
            danhSon(ws, d, true);
          },
          RequestMoThuongDanhSon(ws, d) {
            moThuongDanhSon(ws, d, false);
          },
          RequestMoHetDanhSon(ws, d) {
            moThuongDanhSon(ws, d, true);
          },
          // Lam moi luot danh trong ngay cua 1 nhiem vu: 5 vang (theo hop thoai client)
          RequestResetLuotGiangHo(ws, d) {
            d = d || {};
            const rec = db.user.GiangHo.find((x2) => x2.GiangHoIdx === (d.GiangHoIdx || 0));
            const x = rec && rec.NhiemVu[d.NhiemVuIdx || 0];
            {
              const c = ((cfgGH()[d.GiangHoIdx || 0] || {}).NhiemVuList || [])[d.NhiemVuIdx || 0];
              if (!x || !c || x.T < c.SoLuot1Ngay) return tbErr(ws, "NotifyResetLuotGiangHo", "Cửa này vẫn còn lượt");
            }
            if (db.user.Gamer.Vang < 5) return send(ws, "NotifyResetLuotGiangHo", { ErrorCode: 1, ErrorMessage: "Không đủ vàng" });
            db.user.Gamer.Vang -= 5;
            if (x) x.T = 0;
            db.save();
            send(ws, "NotifyResetLuotGiangHo", { ErrorCode: 0, ErrorMessage: null, Gamer: db.user.Gamer, GiangHo: db.user.GiangHo, GiangHoTinhAnh: db.user.GiangHoTinhAnh });
          },
          RequestAnGaGiangHo(ws, d) {
            const M = "NotifyAnGaGiangHo", gi = (d && d.GiangHoIdx) | 0;
            const GL = (d && d.GiangHoTinhAnh ? db.user.GiangHoTinhAnh : db.user.GiangHo) || [];
            const rec = GL.find((x) => x.GiangHoIdx === gi);
            if (!rec || rec.HoanThanh !== 2) return tbErr(ws, M, rec && rec.HoanThanh > 2 ? "Ải này đã ăn gà rồi" : "Cần đạt 3 sao ở tất cả các cửa của ải mới được ăn gà");
            rec.HoanThanh = 3;
            db.user.GiaTriThoiGian.TheLuc = (db.user.GiaTriThoiGian.TheLuc || 0) + GH_GA;
            log("== an ga ai", gi, d && d.GiangHoTinhAnh ? "(tinh anh)" : "", "+" + GH_GA, "the luc ->", db.user.GiaTriThoiGian.TheLuc);
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, Gamer: db.user.Gamer, GiaTriThoiGian: db.user.GiaTriThoiGian, GiangHo: db.user.GiangHo, GiangHoTinhAnh: db.user.GiangHoTinhAnh });
          },
          // Nhan qua moc "danh thang N lan" cua vung Giang Ho (PhanThuongList trong config).
          RequestNhanThuongGiangHo(ws, d) {
            const ghIdx = (d && (d.GiangHoIdx ?? d.ghIdx)) ?? 0;
            const gh = cfgGH()[ghIdx];
            const rec = db.user.GiangHo.find((x) => x.GiangHoIdx === ghIdx);
            const pt = gh && gh.PhanThuongList[0];
            if (!rec || !pt || (rec.LuotChoi || 0) < pt.LuotNhanThuong || rec.NumNhanThuong > 0) return send(ws, "NotifyNhanThuongGiangHo", { ErrorCode: 1, ErrorMessage: "Chua du luot thang" });
            rec.NumNhanThuong += 1;
            const id = themVatPham(pt.PhanThuong, 1);
            db.save();
            send(ws, "NotifyNhanThuongGiangHo", {
              ErrorCode: 0,
              ErrorMessage: null,
              PhanThuongList: [{ Name: pt.PhanThuong, Count: 1, Level: 1, Loai: pt.PhanThuong.startsWith("VC_") ? 3 : 2, ID: id, Hero: false, TyLe: 0 }],
              UpdateUserInfo: { ErrorCode: 0, GiangHo: db.user.GiangHo, VoCongList: db.user.VoCongList, TrangBiList: db.user.TrangBiList }
            });
          },
          // Lap vo cong cho de tu: CHIEU_THUC -> o 2, NOI_CONG -> o 3, BO_PHAP -> o 4. Vo cong cu tro ve tui (HID 0).
          // Chieu mo de tu: loai 0/1/2 (gia 20/200/500 vang theo OtherCfg). Trung nguoi da co thi nhan Tan Hon.
          RequestLayDeTu(ws, d) {
            d = d || {};
            const loai = Math.max(0, Math.min(2, +d.loai || 0));
            const don = cfgOT()["GiaLayDeTuLoai" + (loai + 1)] || [20, 200, 500][loai];
            const lan = (d.SoLan | 0) === 10 && !d.isFree ? 10 : 1;
            const gia = lan === 10 ? Math.ceil(don * 900 / 100) : don;
            const g = db.user.Gamer;
            if (!d.isFree && g.Vang < gia) return send(ws, "NotifyLayDeTu", { ErrorCode: 1, ErrorMessage: "Không đủ vàng" });
            if (!d.isFree) g.Vang -= gia;
            const KQ = [];
            for (let k = 0; k < lan; k++) {
              const ten = randomDeTu(loai), x = { NhanVatName: ten, TanHonCount: 0 };
              if (db.user.HeroList.some((h) => h.Name === ten)) {
                x.TanHonCount = TAN_HON_TRUNG;
                themTanHon(ten, TAN_HON_TRUNG);
              } else themDeTu(ten);
              KQ.push(x);
            }
            const nv = KQ[0].NhanVatName;
            const res = { ErrorCode: 0, ErrorMessage: null, NhanVatName: nv, TanHonCount: KQ[0].TanHonCount, BonusTanHonName: [], BonusTanHonNhanDuocCount: 0, BonusTanHonNhanDuocIdx: 0, KetQua: KQ };
            db.user.Gamer.LayDeTuKnbCount = (db.user.Gamer.LayDeTuKnbCount || 0) + lan;
            db.save();
            log("== chieu mo", loai, "x" + lan, KQ.map((x) => x.NhanVatName + (x.TanHonCount ? "(hon)" : "")).join(","));
            res.UpdateInfo = { ErrorCode: 0, Gamer: db.user.Gamer, HeroList: db.user.HeroList, HonNhanVatList: db.user.HonNhanVatList, DoiHinh: db.user.DoiHinh };
            send(ws, "NotifyLayDeTu", res);
          },
          // Gop Tan Hon de trieu hoi de tu
          RequestTrieuHoiDeTuBangHon(ws, d) {
            const id = typeof d === "number" ? d : (d || {}).TanHonID;
            const hon = db.user.HonNhanVatList.find((x) => x.ID === id);
            const need = hon && tanHonCan(hon.Name);
            if (!hon || hon.Quantity < need || db.user.HeroList.some((h) => h.Name === hon.Name))
              return send(ws, "NotifyTrieuHoiDeTuBangHon", { ErrorCode: 1, ErrorMessage: "Chua du Tan Hon" });
            hon.Quantity -= need;
            if (hon.Quantity <= 0) db.user.HonNhanVatList.splice(db.user.HonNhanVatList.indexOf(hon), 1);
            themDeTu(hon.Name);
            db.save();
            send(ws, "NotifyTrieuHoiDeTuBangHon", {
              ErrorCode: 0,
              ErrorMessage: null,
              DeTuName: hon.Name,
              UpdateInfo: { ErrorCode: 0, HeroList: db.user.HeroList, HonNhanVatList: db.user.HonNhanVatList, DoiHinh: db.user.DoiHinh }
            });
          },
          // Dua de tu vao o ra tran (Slot), HeroID <= 0 thi bo nguoi o o do
          RequestSetDoiHinh(ws, d) {
            d = d || {};
            log("== SetDoiHinh", JSON.stringify(d));
            const L = chuanRaTran(db.user);
            const slot = Math.max(0, +d.Slot || 0);
            const hero = db.user.HeroList.find((h) => h.HID === d.HeroID);
            if (d.HeroID > 0 && !hero) return send(ws, "NotifySetDoiHinh", { ErrorCode: 1, ErrorMessage: "Không có đệ tử này" });
            if (slot >= 8 || L[slot] < 0) return send(ws, "NotifySetDoiHinh", { ErrorCode: 1, ErrorMessage: "Ô này chưa mở" });
            const old = hero ? L.indexOf(hero.HID) : -1;
            if (!hero) {
              if (L.filter((h) => h > 0).length > 1) L[slot] = 0;
            } else if (old >= 0) {
              [L[old], L[slot]] = [L[slot], L[old]];
            } else {
              const out = db.user.HeroList.find((h) => h.HID === L[slot]);
              if (out) {
                hero.DHPosX = out.DHPosX;
                hero.DHPosY = out.DHPosY;
              } else if (!hero.DHPosY) {
                const n = L.filter((h) => h > 0).length;
                hero.DHPosX = [0.4, 0, -0.4][n % 3];
                hero.DHPosY = 0.3 + Math.floor(n / 3) * 0.35;
              }
              L[slot] = hero.HID;
            }
            for (const k of ["ListHoTro", "ListThienCang"]) db.user.DoiHinh[k] = db.user.DoiHinh[k].map((h) => h > 0 && L.includes(h) ? 0 : h);
            db.save();
            send(ws, "NotifySetDoiHinh", { ErrorCode: 0, ErrorMessage: null, UpdateInfo: { ErrorCode: 0, DoiHinh: db.user.DoiHinh, HeroList: db.user.HeroList } });
          },
          // Tran hinh: vi tri dung cua tung de tu
          RequestSetTranHinh(ws, d) {
            d = d || {};
            log("== SetTranHinh", JSON.stringify(d));
            (d.HeroList || []).forEach((hid, i) => {
              const h = db.user.HeroList.find((x) => x.HID === hid);
              if (h) {
                h.DHPosX = (d.DhXList || [])[i] ?? h.DHPosX;
                h.DHPosY = (d.DhYList || [])[i] ?? h.DHPosY;
              }
            });
            db.save();
            send(ws, "NotifySetTranHinh", { ErrorCode: 0, ErrorMessage: null, UpdateInfo: { ErrorCode: 0, HeroList: db.user.HeroList, DoiHinh: db.user.DoiHinh } });
          },
          // Mac trang bi: o theo tien to ma (VK/MU/AG/TS). HeroID <= 0 thi thao ra.
          RequestSetTrangBi(ws, d) {
            d = d || {};
            log("== SetTrangBi", JSON.stringify(d));
            const tb = db.user.TrangBiList.find((v) => v.ID === d.TrangBiID);
            const slot = tb && TB_SLOT[tb.Name.split("_")[0]];
            const hero = db.user.HeroList.find((h) => h.HID === d.HeroID);
            if (!tb || !slot) return send(ws, "NotifySetTrangBi", { ErrorCode: 1, ErrorMessage: "Khong co trang bi" });
            if (tb.HID) {
              const old = db.user.HeroList.find((h) => h.HID === tb.HID);
              if (old && old[slot] === tb.ID) old[slot] = 0;
              tb.HID = 0;
            }
            if (hero) {
              const cur = db.user.TrangBiList.find((v) => v.ID === hero[slot]);
              if (cur) cur.HID = 0;
              hero[slot] = tb.ID;
              tb.HID = hero.HID;
            }
            db.save();
            send(ws, "NotifySetTrangBi", { ErrorCode: 0, ErrorMessage: null, UpdateInfo: { ErrorCode: 0, HeroList: db.user.HeroList, TrangBiList: db.user.TrangBiList } });
          },
          // Cuong hoa trang bi: +1 cap, khong vuot cap mon phai, tru bac theo giaCuongHoa. Tan Hon dua vao (neu co) bi tieu hao.
          RequestCuongHoaTrangBi(ws, d) {
            d = d || {};
            log("== CuongHoa", JSON.stringify(d));
            const tb = db.user.TrangBiList.find((v) => v.ID === d.TrangBiID);
            const g = db.user.Gamer;
            if (!tb) return send(ws, "NotifyCuongHoaTrangBi", { ErrorCode: 1, ErrorMessage: "Khong co trang bi" });
            const gia = giaCuongHoa(tb);
            if (gia < 0 || tb.Level >= ([2, 3, 4, 5, 6, 7][tb.TinhLuyenLevel | 0] || 2) * g.Level) return send(ws, "NotifyCuongHoaTrangBi", { ErrorCode: 1, ErrorMessage: "Da toi cap toi da" });
            if (g.Bac < gia) return send(ws, "NotifyCuongHoaTrangBi", { ErrorCode: 1, ErrorMessage: "Khong du bac" });
            g.Bac -= gia;
            let tile = 100;
            if (tb.Level > 100) {
              const r = Math.fround(Math.fround(tb.Level) / Math.fround(g.Level)), x = Math.fround(500 / Math.fround(r * r)), f = Math.floor(x);
              tile = x - f === 0.5 ? f % 2 ? f + 1 : f : Math.round(x);
            }
            if (!CFG_NV) cfgNV("");
            (d.HonIDList || []).forEach((id, i) => {
              const h = db.user.HonNhanVatList.find((x) => x.ID === id);
              if (!h) return;
              const n = Math.min(h.Quantity, Math.max(0, (d.CountList || [])[i] | 0)), nvc = CFG_NV[h.Name];
              if (nvc) tile += (nvc.Hang === 1 ? 2 : nvc.Hang === 2 ? 5 : 10) * n;
              h.Quantity -= n;
              if (h.Quantity <= 0) db.user.HonNhanVatList.splice(db.user.HonNhanVatList.indexOf(h), 1);
            });
            const ok = Math.random() * 100 < Math.min(100, tile);
            if (ok) tb.Level += 1;
            log("== cuong hoa", tb.Name, "cap", tb.Level, "ti le", Math.min(100, tile), ok ? "thanh cong" : "that bai");
            db.save();
            send(ws, "NotifyCuongHoaTrangBi", {
              ErrorCode: 0,
              ErrorMessage: null,
              TrangBiID: tb.ID,
              ThayDoiLevel: ok ? 1 : 0,
              UpdateInfo: { ErrorCode: 0, Gamer: g, TrangBiList: db.user.TrangBiList, HonNhanVatList: db.user.HonNhanVatList, HeroList: db.user.HeroList }
            });
          },
          // Ban trang bi trong kho (khong ban mon dang mac). Gia theo client ConfigManager.GetGiaBanTrangBi: hang Binh 40000, khac 200000, cap > 2 cong GetGiaCuongHoaTrangBi(name, cap - 1).
          RequestBanTrangBi(ws, d) {
            d = d || {};
            const ids = new Set(d.TrangBiList || []);
            const L = db.user.TrangBiList;
            let bac = 0;
            for (const tb of L.filter((t) => ids.has(t.ID) && !t.HID)) {
              bac += (tbHang(tb.Name) === 1 ? 4e4 : 2e5) + (tb.Level > 2 ? giaCuongHoa({ Name: tb.Name, Level: tb.Level - 1 }) : 0);
              L.splice(L.indexOf(tb), 1);
            }
            db.user.Gamer.Bac += bac;
            db.save();
            send(ws, "NotifyBanTrangBi", { ErrorCode: 0, ErrorMessage: null, BacNhanDuoc: bac, UpdateInfo: { ErrorCode: 0, Gamer: db.user.Gamer, TrangBiList: L } });
          },
          // ---- Khảm ngọc: NgocID la ID trong VatPhamTieuThuList, CapKham la cap ngoc, ton NgocSoLuongCan[cap] vien
          RequestKhamNgoc(ws, d) {
            d = d || {};
            log("== KhamNgoc", JSON.stringify(d));
            const M = "NotifyKhamNgoc", tb = db.user.TrangBiList.find((v) => v.ID === d.TrangBiID);
            const ngoc = db.user.VatPhamTieuThuList.find((v) => v.ID === d.NgocID);
            const loai = ngoc && NGOC[ngoc.Name], cap = Math.max(1, +d.CapKham || 1), i = Math.min(3, Math.max(1, (+d.Slot || 0) + 1));
            if (!tb || !loai) return tbErr(ws, M, "Khong co ngoc");
            if (!(cfgOT().NgocSoLuongCan[cap] > 0)) return tbErr(ws, M, "Cấp ngọc không hợp lệ");
            if ([1, 2, 3].some((j) => j !== i && tb["Ngoc" + j + "Name"] === ngoc.Name)) return tbErr(ws, M, "Trang bị đã được lắp loại ngọc này");
            const can = cfgOT().NgocSoLuongCan[cap];
            const old = tb["Ngoc" + i + "Name"], oldLv = tb["Ngoc" + i + "Lvl"];
            if (old && oldLv) themVP("VatPhamTieuThuList", old, cfgOT().NgocSoLuongCan[oldLv]);
            if (!truVP("VatPhamTieuThuList", ngoc.Name, can)) {
              if (old && oldLv) truVP("VatPhamTieuThuList", old, cfgOT().NgocSoLuongCan[oldLv]);
              return tbErr(ws, M, "Không đủ ngọc");
            }
            tb["Ngoc" + i + "Name"] = ngoc.Name;
            tb["Ngoc" + i + "Lvl"] = cap;
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, UpdateInfo: upTB() });
          },
          // Gỡ ngọc: nhan lai toan bo ngoc
          RequestGoNgoc(ws, d) {
            d = d || {};
            log("== GoNgoc", JSON.stringify(d));
            const tb = db.user.TrangBiList.find((v) => v.ID === d.TrangBiID), i = Math.min(3, Math.max(1, (+d.Slot || 0) + 1));
            if (!tb || !tb["Ngoc" + i + "Name"]) return tbErr(ws, "NotifyGoNgoc", "O trong");
            themVP("VatPhamTieuThuList", tb["Ngoc" + i + "Name"], cfgOT().NgocSoLuongCan[tb["Ngoc" + i + "Lvl"]] || 0);
            tb["Ngoc" + i + "Name"] = "";
            tb["Ngoc" + i + "Lvl"] = 0;
            db.save();
            send(ws, "NotifyGoNgoc", { ErrorCode: 0, ErrorMessage: null, UpdateInfo: upTB() });
          },
          // Tinh luyện: moi lan +1 sao, tru OtherCfg.TinhLuyen<Hang><sao>.SoManh theo thu tu manh client gui (client gui so dang co), sao 4-5 them Tay Tuy Dan
          RequestTinhLuyenTrangBi(ws, d) {
            d = d || {};
            log("== TinhLuyen", JSON.stringify(d));
            const M = "NotifyTinhLuyenTrangBi", tb = db.user.TrangBiList.find((v) => v.ID === d.TrangBiID);
            if (!tb) return tbErr(ws, M, "Khong co trang bi");
            if (tb.TinhLuyenLevel >= 5) return tbErr(ws, M, "Da toi da");
            const next = tb.TinhLuyenLevel + 1, cfg = cfgOT()["TinhLuyen" + HANG_TEN[tbHang(tb.Name)] + next] || { SoManh: [], SoTayTuyDan: 0 };
            const list = (d.listManhSuDung || []).map((x) => db.user.ManhTrangBiList.find((v) => v.ID === x.ID));
            if (list.length < cfg.SoManh.length || cfg.SoManh.some((n, k) => !list[k] || list[k].Quantity < n)) return tbErr(ws, M, "Khong du manh");
            if (cfg.SoTayTuyDan && soVP("VatPhamTieuThuList", "VP_TAY_TUY_DAN") < cfg.SoTayTuyDan) return tbErr(ws, M, "Khong du Tay Tuy Dan");
            cfg.SoManh.forEach((n, k) => truVP("ManhTrangBiList", list[k].Name, n));
            if (cfg.SoTayTuyDan) truVP("VatPhamTieuThuList", "VP_TAY_TUY_DAN", cfg.SoTayTuyDan);
            const old = tb.TinhLuyenLevel;
            tb.TinhLuyenLevel = next;
            tb.TinhLuyenExp = 0;
            db.save();
            log("== tinh luyen", tb.Name, "sao", old, "->", next, "manh", cfg.SoManh.join("/"), "tay tuy", cfg.SoTayTuyDan);
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, TrangBiID: tb.ID, OldTinhLuyenLvl: old, NewTinhLuyenLvl: next, UpdateInfo: upTB() });
          },
          // Khai quang: can tinh luyen 3 sao, ton ItemCount Huyen Thiet Thach. Ti le = n / (so dong hien co + 1), toi da 3 dong.
          RequestKhaiQuangTrangBi(ws, d) {
            d = d || {};
            log("== KhaiQuang", JSON.stringify(d));
            const M = "NotifyKhaiQuangTrangBi", tb = db.user.TrangBiList.find((v) => v.ID === d.TrangbiID), n = Math.max(1, +d.ItemCount || 1);
            if (!tb) return tbErr(ws, M, "Khong co trang bi");
            if (tb.TinhLuyenLevel < 3) return tbErr(ws, M, "Can tinh luyen 3 sao");
            const cnt = (tb.Effect || []).length;
            if (cnt >= 3) return tbErr(ws, M, "Da du 3 dong");
            if (!truVP("VatPhamTieuThuList", "VP_HUYEN_THIET_THACH", n)) return tbErr(ws, M, "Khong du Huyen Thiet Thach");
            const ok = Math.random() * 100 < n / (cnt + 1);
            if (ok) {
              const loai = pick(effPool(tb, new Set(tb.Effect.map((e) => e.LoaiEff))));
              tb.Effect.push({ LoaiEff: loai, GiaTriTichLuy: 0, EffVal: effVal(loai, effLevels(tb)[cnt]) });
            }
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateInfo: upTB(), newTrangBi: tb, Success: ok, TrangbiID: tb.ID });
          },
          // Tay luyen: doi loai cac dong khai quang (10 Tay Luyen Thach), giu cap dong
          RequestTayLuyenTrangBi(ws, d) {
            var _a;
            d = d || {};
            log("== TayLuyen", JSON.stringify(d));
            const M = "NotifyTayLuyenTrangBi", tb = db.user.TrangBiList.find((v) => v.ID === d.TrangbiID);
            if (!tb || !(tb.Effect || []).length) return tbErr(ws, M, "Trang bi chua khai quang");
            if (!truVP("VatPhamTieuThuList", "VP_TAY_LUYEN_THACH", ((_a = cfgOT().ThanBinhConfig) == null ? void 0 : _a.TayLuyenReq) || 10)) return tbErr(ws, M, "Khong du Tay Luyen Thach");
            const used = /* @__PURE__ */ new Set(), lv = effLevels(tb);
            tb.TayLuyenCho = tb.Effect.map((e, i) => {
              const loai = pick(effPool(tb, used));
              used.add(loai);
              return { LoaiEff: loai, GiaTriTichLuy: e.GiaTriTichLuy || 0, EffVal: effVal(loai, lv[i]) };
            });
            db.user.TayLuyenChoID = tb.ID;
            db.save();
            const { TayLuyenCho, ...xem } = tb;
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateInfo: upTB(), newTrangBi: { ...xem, Effect: TayLuyenCho }, TrangbiID: tb.ID });
          },
          RequestConfirmTayLuyenTrangBi(ws, d) {
            d = d || {};
            log("== ConfirmTayLuyen", JSON.stringify(d));
            const id = typeof d === "number" ? d : d.TrangbiID ?? d.TrangBiID;
            const tb = db.user.TrangBiList.find((v) => v.ID === (id || db.user.TayLuyenChoID));
            if (tb && tb.TayLuyenCho) {
              tb.Effect = tb.TayLuyenCho;
              delete tb.TayLuyenCho;
              delete db.user.TayLuyenChoID;
              db.save();
            }
            send(ws, "NotifyConfirmTayLuyenTrangBi", { ErrorCode: 0, ErrorMessage: null, updateInfo: upTB(), newTrangBi: tb || null, TrangbiID: tb ? tb.ID : 0 });
          },
          // Dung luyen: ra lai gia tri cac dong (1 Dung Luyen Thach), tich luy +1 de len cap dong
          RequestDungLuyenTrangBi(ws, d) {
            var _a;
            d = d || {};
            log("== DungLuyen", JSON.stringify(d));
            const M = "NotifyDungLuyenTrangBi", tb = db.user.TrangBiList.find((v) => v.ID === d.TrangbiID);
            if (!tb || !(tb.Effect || []).length) return tbErr(ws, M, "Trang bi chua khai quang");
            if (!truVP("VatPhamTieuThuList", "VP_DUNG_LUYEN_THACH", ((_a = cfgOT().ThanBinhConfig) == null ? void 0 : _a.DungLuyenReq) || 1)) return tbErr(ws, M, "Khong du Dung Luyen Thach");
            tb.EffecTichLuy = (tb.EffecTichLuy || 0) + 1;
            const lv = effLevels(tb);
            tb.TayLuyenCho = tb.Effect.map((e, i) => ({ ...e, EffVal: effVal(e.LoaiEff, lv[i]) }));
            db.user.TayLuyenChoID = tb.ID;
            db.save();
            const { TayLuyenCho, ...xem } = tb;
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateInfo: upTB(), newTrangBi: { ...xem, Effect: TayLuyenCho }, TrangbiID: tb.ID });
          },
          // Boi duong: 5 Ngu Sac Bao Thach / lan (loai 1 = 10 lan). Ket qua cho xac nhan: mot chi so tang, mot chi so giam.
          // Boi duong de tu (11/12/2026). Client: loai 0 = 1 lan, 2 = 10 lan; o "cao cap" dung cho 100 lan (loai 1) va 1000 lan (loai 3).
          // Moi lan 5 Boi duong dan: +3..10 mot chi so, -0..4 mot chi so khac (GUESS, giong bồi dưỡng trang bi). Tong bồi dưỡng <= tiem luc = cap x 15 + TiemLucBoSung.
          // Ket qua cho o hero.BoiDuongCho, "Tiep nhan" (RequestEndBoiDuong) moi cong vao.
          RequestStartBoiDuong(ws, d) {
            const caoCapLoai = (l) => l === 1 || l === 3;
            d = d || {};
            log("== StartBoiDuong", JSON.stringify(d));
            const M = "NotifyStartBoiDuong", h = db.user.HeroList.find((x) => x.HID === d.HeroID);
            if (!h) return tbErr(ws, M, "Khong co de tu");
            const loai = d.loai | 0, nhan = loai >= 2 ? [1, 10, 100].includes(db.user.BoiDuongNhan) ? db.user.BoiDuongNhan : 1 : 1;
            const lan = ([1, 1, 10, 10][loai] || 1) * nhan, knbLan = caoCapLoai(loai) ? 2 : 0, caoCap = loai === 1 || loai === 3, K = ["MenhBoiDuong", "NgoaiBoiDuong", "ThanBoiDuong", "KhiBoiDuong"];
            const vp = db.user.VatPhamTieuThuList.find((v2) => v2.Name === "VP_BOI_DUONG_DAN"), co = vp ? vp.Quantity : 0;
            const tiemLuc = (h.Level || 1) * 15 + (h.TiemLucBoSung || 0) + (h.ThienMaBuf || 0), cur = K.map((k) => h[k] || 0);
            if (co < 5) return tbErr(ws, M, "Khong du Boi Duong Dan");
            if (cur.reduce((a, b) => a + b, 0) >= tiemLuc) return tbErr(ws, M, "Đệ tử đã dùng hết tiềm lực. Lên cấp hoặc uống rượu để có thêm.");
            if (db.user.Gamer.Vang < knbLan) return tbErr(ws, M, "Không đủ Kim Nguyên Bảo");
            const v = [...cur];
            let n = 0;
            while (n < lan && (n + 1) * 5 <= co && (n + 1) * knbLan <= db.user.Gamer.Vang && v.reduce((a, b) => a + b, 0) < tiemLuc) {
              const cong = Math.floor(Math.random() * 4);
              let tru = Math.floor(Math.random() * 3);
              if (tru >= cong) tru += 1;
              v[cong] += caoCap ? 6 + Math.floor(Math.random() * 5) : 3 + Math.floor(Math.random() * 8);
              if (!caoCap) v[tru] = Math.max(0, v[tru] - Math.floor(Math.random() * 5));
              const du = v.reduce((a, b) => a + b, 0) - tiemLuc;
              if (du > 0) v[cong] -= du;
              n++;
            }
            truVP("VatPhamTieuThuList", "VP_BOI_DUONG_DAN", n * 5);
            db.user.Gamer.Vang -= n * knbLan;
            h.BddTichLuy = (h.BddTichLuy || 0) + n * 5;
            const delta = v.map((x, i) => x - cur[i]);
            h.BoiDuongCho = delta;
            const idx = (f) => delta.reduce((b, x, i) => f(x, delta[b]) ? i : b, 0);
            log("== BoiDuong", h.Name, n, "lan", JSON.stringify(delta));
            db.save();
            send(ws, M, {
              ErrorCode: 0,
              ErrorMessage: null,
              UpdateInfo: upAll(),
              HID: h.HID,
              MenhThayDoi: delta[0],
              NgoaiThayDoi: delta[1],
              ThanThayDoi: delta[2],
              KhiThayDoi: delta[3],
              LoaiCong: idx((a, b) => a > b),
              LoaiTru: Math.min(...delta) < 0 ? idx((a, b) => a < b) : idx((a, b) => a > b)
            });
          },
          // Uong ruou voi Tieu Phong (11/12/2026): ruou VP_RUOU_TIEM_LUC_0/1/2 cong 2/4/8 TiemLucBoSung, tran = cap de tu x 4
          // (ConfigManager.GetMaxTiemLucUongRuou). Client tinh tiem luc con lai = cap x 15 + TiemLucBoSung + ThienMaBuf - tong boi duong.
          RequestUongRuouTieuPhong(ws, d) {
            d = d || {};
            log("== UongRuou", JSON.stringify(d));
            const M = "NotifyUongRuouTieuPhong", h = db.user.HeroList.find((x) => x.HID === d.NhanVatID);
            if (!h) return tbErr(ws, M, "Không có đệ tử này");
            const L = db.user.VatPhamTieuThuList, RUOU = ["VP_RUOU_TIEM_LUC_0", "VP_RUOU_TIEM_LUC_1", "VP_RUOU_TIEM_LUC_2"];
            const vp = L.find((v) => v.ID === d.VatPhamID && RUOU.includes(v.Name)) || L.find((v) => v.Name === RUOU[d.VatPhamID]);
            if (!vp || !(vp.Quantity > 0)) return tbErr(ws, M, "Chưởng môn chưa có rượu loại này.");
            const tran = (h.Level || 1) * 4, cu = h.TiemLucBoSung || 0;
            if (cu >= tran) return tbErr(ws, M, "Tiềm lực uống rượu đạt tối đa. Đệ tử không được uống tiếp.");
            truVP("VatPhamTieuThuList", vp.Name, 1);
            h.TiemLucBoSung = Math.min(tran, cu + [2, 4, 8][RUOU.indexOf(vp.Name)]);
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, TiemLuc: h.TiemLucBoSung - cu, UpdateInfo: upAll() });
          },
          RequestGetDoiRuouInfo(ws) {
            send(ws, "NotifyGetDoiRuouInfo", doiRuouInfo());
          },
          // Doi ruou: o Idx (0..2) gia GiaDoiRuou0/1/2 (5/10/100). UseKnb thi tru KNB, khong thi tru Tan Hon (TanHonID) cung so luong: GUESS
          RequestDoiRuou(ws, d) {
            d = d || {};
            log("== DoiRuou", JSON.stringify(d));
            const M = "NotifyDoiRuou", i = Math.max(0, Math.min(2, d.Idx | 0)), gia = cfgOT()["GiaDoiRuou" + i] || [5, 10, 100][i], g = db.user.Gamer;
            if (d.UseKnb) {
              if (g.Vang < gia) return tbErr(ws, M, "Không đủ Kim Nguyên Bảo");
              g.Vang -= gia;
            } else {
              const hon = db.user.HonNhanVatList.find((x) => x.ID === d.TanHonID);
              if (!hon || hon.Quantity < gia) return tbErr(ws, M, "Không đủ Tàn Hồn");
              hon.Quantity -= gia;
              if (hon.Quantity <= 0) db.user.HonNhanVatList.splice(db.user.HonNhanVatList.indexOf(hon), 1);
            }
            const pt = [phatThuong("VP_RUOU_TIEM_LUC_" + i, 1)];
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, UpdateDoiRuouInfo: doiRuouInfo(), PhanThuongResponse: ptResp(pt) });
          },
          RequestEndBoiDuong(ws, d) {
            d = d || {};
            log("== EndBoiDuong", JSON.stringify(d));
            const h = db.user.HeroList.find((x) => x.HID === d.HeroID);
            if (!h) return tbErr(ws, "NotifyEndBoiDuong", "Khong co de tu");
            if (h.BoiDuongCho) {
              ["MenhBoiDuong", "NgoaiBoiDuong", "ThanBoiDuong", "KhiBoiDuong"].forEach((k, i) => {
                h[k] = Math.max(0, (h[k] || 0) + h.BoiDuongCho[i]);
              });
              delete h.BoiDuongCho;
              chiSo(h);
            }
            db.save();
            send(ws, "NotifyEndBoiDuong", { ErrorCode: 0, ErrorMessage: null, UpdateInfo: upAll() });
          },
          RequestStartBoiDuongTrangBi(ws, d) {
            d = d || {};
            log("== StartBoiDuongTB", JSON.stringify(d));
            const M = "NotifyStartBoiDuongTrangBi", tb = db.user.TrangBiList.find((v) => v.ID === d.TrangBiID);
            const lan = d.loai === 1 ? 10 : 1;
            if (!tb) return tbErr(ws, M, "Khong co trang bi");
            if (!truVP("VatPhamTieuThuList", "VP_NGU_SAC_BAO_THACH", 5 * lan)) return tbErr(ws, M, "Khong du Ngu Sac Bao Thach");
            const cong = Math.floor(Math.random() * 4);
            let tru = Math.floor(Math.random() * 3);
            if (tru >= cong) tru += 1;
            const delta = [0, 0, 0, 0];
            for (let k = 0; k < lan; k++) {
              delta[cong] += 3 + Math.floor(Math.random() * 8);
              delta[tru] -= Math.floor(Math.random() * 5);
            }
            const key = ["MenhBoiDuong", "NgoaiBoiDuong", "ThanBoiDuong", "KhiBoiDuong"];
            delta[tru] = Math.max(delta[tru], -(tb[key[tru]] || 0)) || 0;
            tb.BoiDuongCho = delta;
            db.save();
            send(ws, M, {
              ErrorCode: 0,
              ErrorMessage: null,
              UpdateInfo: upTB(),
              TrangBiID: tb.ID,
              MenhThayDoi: delta[0],
              NgoaiThayDoi: delta[1],
              ThanThayDoi: delta[2],
              KhiThayDoi: delta[3],
              LoaiCong: cong,
              LoaiTru: tru
            });
          },
          RequestEndBoiDuongTrangBi(ws, d) {
            d = d || {};
            log("== EndBoiDuongTB", JSON.stringify(d));
            const tb = db.user.TrangBiList.find((v) => v.ID === d.TrangBiID);
            if (!tb) return tbErr(ws, "NotifyEndBoiDuongTrangBi", "Khong co trang bi");
            if (tb.BoiDuongCho) {
              ["MenhBoiDuong", "NgoaiBoiDuong", "ThanBoiDuong", "KhiBoiDuong"].forEach((k, i) => {
                tb[k] = Math.max(0, (tb[k] || 0) + tb.BoiDuongCho[i]);
              });
              delete tb.BoiDuongCho;
            }
            db.save();
            send(ws, "NotifyEndBoiDuongTrangBi", { ErrorCode: 0, ErrorMessage: null, TrangBiID: tb.ID, UpdateInfo: upTB() });
          },
          // ---- Bao Khi (Thien Ma Lenh). Che tac: 100 Thien Ma Tan Phien -> lenh moi, mo san o 1 (chieu thuc)
          RequestThienMaLenhCreate(ws, d) {
            d = d || {};
            log("== TML Create", JSON.stringify(d));
            const M = "NotifyThienMaLenhCreate";
            if (!truVP("VatPhamTieuThuList", "VP_THIEN_MA_TAN_PHIEN", 100)) return tbErr(ws, M, "Khong du Thien Ma Tan Phien");
            const L = db.user.ListThienMaLenh, r = () => Math.floor(Math.random() * 1e5);
            const t = tmlTinh({
              ID: 1 + Math.max(0, ...L.map((x) => x.ID)),
              HID: 0,
              GID: 1,
              Slot1: tmlRandom(1),
              Slot2: "",
              Slot3: "",
              TichLuySlot1: r(),
              TichLuySlot2: r(),
              TichLuySlot3: r(),
              Value1: 0,
              Value2: 0,
              Value3: 0,
              TichLuy1: 0,
              TichLuy2: 0,
              TichLuy3: 0
            });
            L.push(t);
            db.save();
            send(ws, M, upTML(t));
          },
          // Mo khoa o 2/3: 1 Hoang Kim Tieu Dao
          RequestThienMaOpenSlot(ws, d) {
            d = d || {};
            log("== TML OpenSlot", JSON.stringify(d));
            const M = "NotifyThienMaOpenSlot", t = db.user.ListThienMaLenh.find((x) => x.ID === d.ID), o = d.SlotID | 0;
            if (!t || !TML_LOAI[o]) return tbErr(ws, M, "Du lieu khong hop le");
            if (t["Slot" + o]) return tbErr(ws, M, "O da mo");
            if (!truVP("VatPhamTieuThuList", "VP_HOANG_KIM_TIEU_DAO", 1)) return tbErr(ws, M, "Khong du Hoang Kim Tieu Dao");
            t["Slot" + o] = tmlRandom(o);
            tmlTinh(t);
            db.save();
            send(ws, M, upTML(t));
          },
          // Kham: 10 Tieu Dao, quay vo cong khac cho o; tra ban ung vien, cho Confirm (giu cap cuong hoa cua o: GUESS)
          RequestThienMaQuaySlot(ws, d) {
            d = d || {};
            log("== TML QuaySlot", JSON.stringify(d));
            const M = "NotifyThienMaQuaySlot", t = db.user.ListThienMaLenh.find((x) => x.ID === d.ID), o = d.SlotID | 0;
            if (!t || !TML_LOAI[o] || !t["Slot" + o]) return tbErr(ws, M, "O chua mo");
            if (!truVP("VatPhamTieuThuList", "VP_HOANG_KIM_TIEU_DAO", 10)) return tbErr(ws, M, "Khong du Hoang Kim Tieu Dao");
            const { Cho, ...goc } = t;
            const moi = tmlTinh({ ...goc, ["Slot" + o]: tmlRandom(o, t["Slot" + o]), ["TichLuySlot" + o]: Math.floor(Math.random() * 1e5) });
            t.Cho = { slot: o, code: moi["Slot" + o], seed: moi["TichLuySlot" + o] };
            db.save();
            send(ws, M, upTML(moi));
          },
          RequestThienMaQuaySlotConfirm(ws, d) {
            log("== TML Confirm", JSON.stringify(d));
            if (Array.isArray(d)) d = d[0];
            const nhan = d === true || d === 1 || d === "true" || d && (d.Confirm === true || d.confirm === true || d.value === true);
            const t = db.user.ListThienMaLenh.find((x) => x.Cho);
            if (!t) return send(ws, "NotifyThienMaQuaySlotConfirm", upTML(db.user.ListThienMaLenh[0]));
            if (nhan) {
              t["Slot" + t.Cho.slot] = t.Cho.code;
              t["TichLuySlot" + t.Cho.slot] = t.Cho.seed;
            }
            delete t.Cho;
            tmlTinh(t);
            db.save();
            send(ws, "NotifyThienMaQuaySlotConfirm", upTML(t));
          },
          // Cuong hoa o: ThienMaExpReq[TichLuyN] Huyet Ngoc, toi da 98
          RequestThienMaUpgradeSlot(ws, d) {
            d = d || {};
            log("== TML Upgrade", JSON.stringify(d));
            const M = "NotifyThienMaUpgradeSlot", t = db.user.ListThienMaLenh.find((x) => x.ID === d.ID), o = d.SlotID | 0, E = cfgOT().ThienMaExpReq || [];
            if (!t || !TML_LOAI[o] || !t["Slot" + o]) return tbErr(ws, M, "O chua mo");
            const lv = t["TichLuy" + o] || 0;
            if (lv + 1 >= E.length) return tbErr(ws, M, "O da cuong hoa toi da");
            if (!truVP("VatPhamTieuThuList", "VP_HUYET_NGOC", E[lv])) return tbErr(ws, M, "Khong du Huyet Ngoc");
            t["TichLuy" + o] = lv + 1;
            tmlTinh(t);
            db.save();
            send(ws, M, upTML(t));
          },
          // Deo vao o 1/2 cua de tu (go khoi de tu cu)
          RequestThienMaEquip(ws, d) {
            d = d || {};
            log("== TML Equip", JSON.stringify(d));
            const M = "NotifyThienMaEquip", u = db.user, t = u.ListThienMaLenh.find((x) => x.ID === d.ID), h = u.HeroList.find((x) => x.HID === d.HeroID), o = d.SlotID === 2 ? 2 : 1;
            if (!t || !h) return tbErr(ws, M, "Du lieu khong hop le");
            for (const x of u.HeroList) for (const k of ["ThienMaLenhID1", "ThienMaLenhID2"]) if (x[k] === t.ID) x[k] = 0;
            const cu = u.ListThienMaLenh.find((x) => x.ID === h["ThienMaLenhID" + o]);
            if (cu) cu.HID = 0;
            h["ThienMaLenhID" + o] = t.ID;
            t.HID = h.HID;
            db.save();
            send(ws, M, upTML(t));
          },
          // Thien Ma Ha Phong: quay 1 Than Huyet Thach -> 1 de tu ra tran ngau nhien duoc +BufValue (ThienMaBuf).
          // Dac biet (+1 Than Vuong Tinh Huyet): 50% trung de tu chon; cao cap (+100 KNB): chac chan. Bien do 1..10: GUESS
          RequestQuayThienMaHaPhong(ws, d) {
            d = d || {};
            log("== HaPhong", JSON.stringify(d));
            const M = "NotifyQuayThienMaHaPhong", u = db.user, g = u.Gamer;
            const doi = u.DoiHinh.ListRaTran.map((hid) => u.HeroList.find((x) => x.HID === hid)).filter(Boolean);
            if (!doi.length) return tbErr(ws, M, "Chua co doi hinh");
            const focus = d.IsFocus && d.HeroID > 0 && doi.find((x) => x.HID === d.HeroID), cao = focus && d.IsFocusCaoCap;
            if (soVP("VatPhamTieuThuList", "VP_THAN_HUYET_THACH") < 1) return tbErr(ws, M, "Khong du Than Huyet Thach");
            if (focus && soVP("VatPhamTieuThuList", "VP_THAN_VUONG_TINH_HUYET") < 1) return tbErr(ws, M, "Khong du Than Vuong Tinh Huyet");
            if (cao && g.Vang < 100) return tbErr(ws, M, "Khong du Kim Nguyen Bao");
            truVP("VatPhamTieuThuList", "VP_THAN_HUYET_THACH", 1);
            if (focus) truVP("VatPhamTieuThuList", "VP_THAN_VUONG_TINH_HUYET", 1);
            if (cao) g.Vang -= 100;
            const h = cao || focus && Math.random() < 0.5 ? focus : doi[Math.floor(Math.random() * doi.length)];
            const buf = 1 + Math.floor(Math.random() * 10);
            h.ThienMaBuf = (h.ThienMaBuf || 0) + buf;
            chiSo(h);
            const pt = [{ Name: "BAC", Count: 1e4, Level: 1, Loai: 0, ID: 0, Hero: false, TyLe: 0 }];
            g.Bac += 1e4;
            if (Math.random() < 0.1) {
              themVP("VatPhamTieuThuList", "VP_THAN_VUONG_TINH_HUYET", 1);
              pt.push({ Name: "VP_THAN_VUONG_TINH_HUYET", Count: 1, Level: 1, Loai: 4, ID: 0, Hero: false, TyLe: 0 });
            }
            db.save();
            send(ws, M, {
              ErrorCode: 0,
              ErrorMessage: null,
              HeroID: h.HID,
              BufValue: buf,
              phanthuong: { ErrorCode: 0, PhanThuongList: pt },
              UpdateInfo: { ErrorCode: 0, Gamer: g, HeroList: u.HeroList, VatPhamTieuThuList: u.VatPhamTieuThuList }
            });
          },
          // ---- Nguyen Khi. Mua (tab Luyen Khi): 20 Nguyen Khi Dan / vien (NguyenKhiDanRequired), ra vien cap 1 dung loai chon
          RequestMuaNguyenKhi(ws, d) {
            d = d || {};
            log("== MuaNK", JSON.stringify(d));
            const M = "NotifyMuaNguyenKhi", code = NK_KEYS[d.nguyenKhiType | 0];
            if (!code || !nkCfg(code).DisplayName) return tbErr(ws, M, "Khong co loai nguyen khi nay");
            if (!truVP("VatPhamTieuThuList", "VP_NGUYEN_KHI_DAN", nkCfg(code).NguyenKhiDanRequired || 20)) return tbErr(ws, M, "Khong du Nguyen Khi Dan");
            const L = db.user.NguyenKhiList, nk = nkTinh({ ID: 1 + Math.max(0, ...L.map((x) => x.ID)), Codename: code, HID: 0, Level: 1, GID: 1, ExpRequired: 0 });
            L.push(nk);
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateUserInfo: upNK(), phanthuong: { ErrorCode: 0, PhanThuongList: [{ Name: code, Count: 1, Level: 1, Loai: 14, ID: nk.ID, Hero: false, TyLe: 0 }] } });
          },
          // Lap vao o Slot (1..6) cua de tu; vien dang o de tu khac / o khac thi go ra
          RequestLapNguyenKhi(ws, d) {
            d = d || {};
            log("== LapNK", JSON.stringify(d));
            const M = "NotifyLapNguyenKhi", u = db.user, h = u.HeroList.find((x) => x.HID === d.HID), slot = d.Slot | 0;
            const nk = u.NguyenKhiList.find((x) => x.ID === d.NguyenKhiID);
            if (!h || !nk || slot < 1 || slot > 6) return tbErr(ws, M, "Du lieu khong hop le");
            for (const x of u.HeroList) for (let i = 1; i <= 6; i++) if (x["NguyenKhi" + i + "ID"] === nk.ID) x["NguyenKhi" + i + "ID"] = 0;
            const cu = u.NguyenKhiList.find((x) => x.ID === h["NguyenKhi" + slot + "ID"]);
            if (cu) cu.HID = 0;
            h["NguyenKhi" + slot + "ID"] = nk.ID;
            nk.HID = h.HID;
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateUserInfo: upNK() });
          },
          RequestThaoNguyenKhi(ws, d) {
            d = d || {};
            const u = db.user, h = u.HeroList.find((x) => x.HID === d.HID), slot = d.Slot | 0;
            if (h && slot >= 1 && slot <= 6) {
              const nk = u.NguyenKhiList.find((x) => x.ID === h["NguyenKhi" + slot + "ID"]);
              if (nk) nk.HID = 0;
              h["NguyenKhi" + slot + "ID"] = 0;
              db.save();
            }
            send(ws, "NotifyThaoNguyenKhi", { ErrorCode: 0, ErrorMessage: null, updateUserInfo: upNK() });
          },
          RequestNangCapNguyenKhi(ws, d) {
            d = d || {};
            log("== NangCapNK", JSON.stringify(d));
            const M = "NotifyNangCapNguyenKhi", nk = db.user.NguyenKhiList.find((x) => x.ID === d.NguyenKhiID);
            if (!nk) return tbErr(ws, M, "Khong co nguyen khi");
            nkTinh(nk);
            if (!nk.ExpRequired) return tbErr(ws, M, "Nguyen khi da cap toi da");
            if (!truVP("VatPhamTieuThuList", "VP_NGUYEN_KHI_DAN", nk.ExpRequired)) return tbErr(ws, M, "Khong du Nguyen Khi Dan");
            nk.Level += 1;
            nkTinh(nk);
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, NguyenKhiID: nk.ID, updateUserInfo: upNK() });
          },
          // Chuyen sinh de tu: client chan Level>=300 va CapDotPha 3 sao; ton 100 Lenh Bai Chuyen Sinh.
          // Level, CapDotPha ve lai, ChuyenSinh+1; EXP vuot cap 300 (toi da bang EXP 1->300) tra lai bang Hoa Than Dan (1.000.000 EXP/vien).
          RequestChuyenSinhDeTu(ws, d) {
            log("== ChuyenSinh", JSON.stringify(d));
            if (Array.isArray(d)) d = d[0];
            const M = "NotifyChuyenSinhDeTu", hid = typeof d === "object" && d ? d.HeroID ?? d.heroId ?? d.HID : d;
            const h = db.user.HeroList.find((x) => x.HID === (hid | 0)), C = cfgOT().ChuyenSinhConfig || {};
            if (!h) return tbErr(ws, M, "Không có đệ tử này");
            const capCan = C.LevelRequired || 320, dpCan = C.DotPhaRequired || 3, toiDa = C.SoLanToiDa || 3, lan = (h.ChuyenSinh || 0) + 1;
            if (lan > toiDa) return tbErr(ws, M, "Đệ tử đã chuyển sinh tối đa " + toiDa + " lần.");
            if ((h.Level || 1) < capCan || (h.CapDotPha || 0) < dpCan) return tbErr(ws, M, "Đệ tử chưa đủ điều kiện chuyển sinh (cấp " + capCan + ", đột phá " + dpCan + " sao).");
            const can = (C.LenhBaiTheoLan || [])[lan - 1] || C.LenhBaiChuyenSinhRequired || 100;
            if (!truVP("VatPhamTieuThuList", "VP_LENH_BAI_CHUYEN_SINH", can)) return tbErr(ws, M, "Cần " + can + " Lệnh Bài Chuyển Sinh");
            let t300 = 0, tong = h.Exp || 0;
            for (let lv = 1; lv < nvMaxLv() && lv < h.Level; lv++) {
              const e = heroMaxExp({ Name: h.Name, Level: lv });
              tong += e;
              if (lv < 300) t300 += e;
            }
            const dan = Math.floor(Math.max(0, Math.min(tong - t300, t300)) / 1e6);
            chuyenBoiDuongCS(h);
            h.Level = 1;
            h.Exp = 0;
            h.CapDotPha = 1;
            h.ChuyenSinh = (h.ChuyenSinh || 0) + 1;
            const pt = dan > 0 ? [phatThuong("VP_HOA_THAN_DAN", dan)] : [];
            chiSo(h);
            db.save();
            log("== ChuyenSinh", h.Name, "lan", h.ChuyenSinh, "tra Hoa Than Dan", dan);
            const up = upAll();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateInfo: up, UpdateInfo: up, phanthuong: ptResp(pt) });
          },
          // Tu luyen (dot pha) de tu: Tan Hon cua chinh de tu do, lan n ton 30*n (30/60/90), toi da 3 cap; chi so goc +10%/cap
          RequestTuLuyenDeTu(ws, d) {
            d = d || {};
            log("== TuLuyen", JSON.stringify(d));
            const M = "NotifyTuLuyenDeTu", h = db.user.HeroList.find((x) => x.HID === d.HeroID);
            const hon = db.user.HonNhanVatList.find((x) => x.ID === d.HonID);
            if (!h) return tbErr(ws, M, "Khong co de tu");
            if (!hon || hon.Name !== h.Name) return tbErr(ws, M, "Khong co Tan Hon cua de tu nay");
            const cap = h.CapDotPha || 0;
            if (cap >= 3) return tbErr(ws, M, "Da tu luyen toi da");
            if (!truVP("HonNhanVatList", h.Name, 30 * (cap + 1))) return tbErr(ws, M, "Khong du Tan Hon");
            h.CapDotPha = cap + 1;
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, UpdateInfo: { ErrorCode: 0, Gamer: db.user.Gamer, HeroList: db.user.HeroList, HonNhanVatList: db.user.HonNhanVatList } });
          },
          // ---- Chien Hon: trieu hoi bang 60 Tan Hon cua chinh de tu do (de tu Hang > 2, client da chan)
          RequestTrieuHoiChienHon(ws, d) {
            d = d || {};
            log("== TrieuHoiCH", JSON.stringify(d));
            const M = "NotifyTrieuHoiChienHon", h = db.user.HeroList.find((x) => x.HID === d.HID);
            if (!h) return tbErr(ws, M, "Khong co de tu");
            if (db.user.ChienHonList.some((c) => c.HID === h.HID)) return tbErr(ws, M, "De tu da co Chien Hon");
            if (!cfgCH()[h.Name]) return tbErr(ws, M, "De tu nay khong co Chien Hon");
            if (!truVP("HonNhanVatList", h.Name, cfgOT().SoHonTrieuHoiChienHon || 60)) return tbErr(ws, M, "Khong du Tan Hon");
            const L = db.user.ChienHonList;
            L.push(chTinh({
              ID: 1 + Math.max(0, ...L.map((c) => c.ID)),
              HID: h.HID,
              GID: 1,
              Name: h.Name,
              Level: 1,
              Exp: 0,
              MaxExp: 0,
              DotPha: 0,
              LoaiBuff: Math.floor(Math.random() * 4),
              MenhBoiDuong: 0,
              NgoaiBoiDuong: 0,
              ThanBoiDuong: 0,
              KhiBoiDuong: 0,
              HuyenKhi1ID: 0,
              HuyenKhi2ID: 0,
              Menh: 0,
              Ngoai: 0,
              ThanPhap: 0,
              Noi: 0
            }));
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, HID: h.HID, updateInfo: upCH() });
          },
          // Thang cap: an Tan Hon (bat ky de tu) va Tien Linh Dan (15000 exp/vien)
          RequestUseTanHonTangLevelChienHon(ws, d) {
            d = d || {};
            log("== TangLevelCH", JSON.stringify(d));
            const M = "NotifyUseTanHonTangLevelChienHon", ch = db.user.ChienHonList.find((c) => c.ID === d.ChienHonID);
            if (!ch) return tbErr(ws, M, "Khong co Chien Hon");
            const can = /* @__PURE__ */ new Map(), L = db.user.HonNhanVatList;
            for (const x of d.HonNVsNeed || []) {
              const n = Math.max(0, x.Count | 0);
              if (n) can.set(x.ID, (can.get(x.ID) || 0) + n);
            }
            for (const [id, n] of can) {
              const hn = L.find((v) => v.ID === id);
              if (!hn || hn.Quantity < n) return tbErr(ws, M, "Khong du Tan Hon");
            }
            const tld = Math.max(0, d.UseTienLinhDan | 0);
            if (soVP("VatPhamTieuThuList", "VP_TIEN_LINH_DAN") < tld) return tbErr(ws, M, "Khong du Tien Linh Dan");
            if (!can.size && !tld) return tbErr(ws, M, "Chua chon nguyen lieu");
            let exp = tld * (cfgOT().TienLinhDanExp || 15e3);
            for (const [id, n] of can) {
              const hn = L.find((v) => v.ID === id);
              exp += n * (EXP_TAN_HON[cfgNV(hn.Name).Hang] || EXP_TAN_HON[1]);
              truVP("HonNhanVatList", hn.Name, n);
            }
            if (tld) truVP("VatPhamTieuThuList", "VP_TIEN_LINH_DAN", tld);
            chExp(ch, exp);
            log("   +exp", exp, "-> cap", ch.Level);
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, ChienHonID: ch.ID, updateInfo: upCH() });
          },
          // Dot pha (toi da 3): Tan Hon cung ten [60,90,120] + 120 Chien Than Dan; chi so chien hon +[15,30,45]%
          RequestDotPhaChienHon(ws, d) {
            d = d || {};
            log("== DotPhaCH", JSON.stringify(d));
            const M = "NotifyDotPhaChienHon", ch = db.user.ChienHonList.find((c) => c.ID === d.ChienHonID), O = cfgOT();
            if (!ch) return tbErr(ws, M, "Khong co Chien Hon");
            const dp = ch.DotPha || 0, honCan = (O.ChienHonDotPhaTanHonNeedCfg || [])[dp], danCan = O.ChienHonDotPhaChienThanDanNeed || 120;
            if (honCan == null) return tbErr(ws, M, "Da dot pha toi da");
            if (soVP("HonNhanVatList", ch.Name) < honCan) return tbErr(ws, M, "Khong du Tan Hon");
            if (soVP("VatPhamTieuThuList", "VP_CHIEN_THAN_DAN") < danCan) return tbErr(ws, M, "Khong du Chien Than Dan");
            truVP("HonNhanVatList", ch.Name, honCan);
            truVP("VatPhamTieuThuList", "VP_CHIEN_THAN_DAN", danCan);
            ch.DotPha = dp + 1;
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, ChienHonID: ch.ID, updateInfo: upCH() });
          },
          // Doi thuoc tinh: 100 Huyen Nguyen Dan, LoaiBuff ngau nhien khac loai cu (GUESS)
          RequestChienHonChangeBuff(ws, d) {
            d = d || {};
            log("== ChangeBuffCH", JSON.stringify(d));
            const M = "NotifyChienHonChangeBuff", ch = db.user.ChienHonList.find((c) => c.ID === (d.ID ?? d.ChienHonID));
            if (!ch) return tbErr(ws, M, "Khong co Chien Hon");
            if (!truVP("VatPhamTieuThuList", "VP_HUYEN_NGUYEN_DAN", cfgOT().HuyenNguyenDanNeedChangeBuff || 100)) return tbErr(ws, M, "Khong du Huyen Nguyen Dan");
            ch.LoaiBuff = ((ch.LoaiBuff || 0) + 1 + Math.floor(Math.random() * 3)) % 4;
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, ChienHonID: ch.ID, updateInfo: upCH() });
          },
          // Boi duong: loai 1 = 1 lan, 3 = 10 lan; moi lan 5 Dich Can Dan + 2 KNB (so tren UI). Tong boi duong <= Level*60.
          RequestStartBoiDuongChienHon(ws, d) {
            d = d || {};
            log("== StartBoiDuongCH", JSON.stringify(d));
            const M = "NotifyStartBoiDuongChienHon", ch = db.user.ChienHonList.find((c) => c.ID === d.ID), g = db.user.Gamer;
            if (!ch) return tbErr(ws, M, "Khong co Chien Hon");
            const nhan = [1, 10, 100].includes(db.user.BoiDuongNhan) ? db.user.BoiDuongNhan : 1, lan = d.loai === 3 ? 10 * nhan : 1;
            if (g.Vang < 2) return tbErr(ws, M, "Khong du Kim Nguyen Bao");
            if (soVP("VatPhamTieuThuList", "VP_DICH_CAN_DAN") < 5) return tbErr(ws, M, "Khong du Dich Can Dan");
            const toiDa = Math.min(lan, Math.floor(soVP("VatPhamTieuThuList", "VP_DICH_CAN_DAN") / 5), Math.floor(g.Vang / 2));
            const cong = Math.floor(Math.random() * 4);
            let tru = Math.floor(Math.random() * 3);
            if (tru >= cong) tru += 1;
            const delta = [0, 0, 0, 0], tong = CH_BD.reduce((s, k) => s + (ch[k] || 0), 0), tran = (ch.Level || 1) * 60;
            const conLai = () => tran - tong - (Math.max(delta[tru], -(ch[CH_BD[tru]] || 0)) || 0);
            let n = 0;
            while (n < toiDa) {
              n++;
              delta[cong] += 3 + Math.floor(Math.random() * 8);
              delta[tru] -= Math.floor(Math.random() * 5);
              if (delta[cong] >= conLai()) break;
            }
            truVP("VatPhamTieuThuList", "VP_DICH_CAN_DAN", 5 * n);
            g.Vang -= 2 * n;
            delta[tru] = Math.max(delta[tru], -(ch[CH_BD[tru]] || 0)) || 0;
            const con = tran - tong - delta[tru];
            delta[cong] = Math.max(0, Math.min(delta[cong], con));
            if (lan > 10) log("== BoiDuongCH x" + nhan, "lam", n, "/", lan, "lan");
            ch.BoiDuongCho = delta;
            db.save();
            send(ws, M, {
              ErrorCode: 0,
              ErrorMessage: null,
              UpdateInfo: upCH(),
              ID: ch.ID,
              MenhThayDoi: delta[0],
              NgoaiThayDoi: delta[1],
              ThanThayDoi: delta[2],
              KhiThayDoi: delta[3],
              LoaiCong: cong,
              LoaiTru: tru
            });
          },
          RequestEndBoiDuongChienHon(ws, d) {
            d = d || {};
            log("== EndBoiDuongCH", JSON.stringify(d));
            const M = "NotifyEndBoiDuongChienHon", ch = db.user.ChienHonList.find((c) => c.ID === d.ID);
            if (!ch) return tbErr(ws, M, "Khong co Chien Hon");
            const delta = ch.BoiDuongCho;
            if (delta) {
              CH_BD.forEach((k, i) => {
                ch[k] = Math.max(0, (ch[k] || 0) + delta[i]);
              });
              delete ch.BoiDuongCho;
              chTinh(ch);
            }
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, ID: ch.ID, UpdateInfo: upCH() });
          },
          // ---- Huyen Khi: che tac = 1 vo cong trong tui + 100 Huyen Than Lenh -> 1 Huyen Khi cap 1 ngau nhien ngu hanh (GUESS)
          RequestCheTaoHuyenKhi(ws, d) {
            d = d || {};
            log("== CheTaoHK", JSON.stringify(d));
            const M = "NotifyCheTaoHuyenKhi", u = db.user, vid = d.VoCongID ?? d.voCongNeed;
            const vc = u.VoCongList.find((v) => v.ID === vid);
            if (!vc) return tbErr(ws, M, "Chua chon vo cong");
            if (!/_S$/.test(vc.Name) || (cfgVC()[vc.Name] || {}).Hang !== 3) return tbErr(ws, M, "Can vo cong Thuong quyen cap Giap");
            if (vc.HID || u.HeroList.some((h) => [h.VoCong2ID, h.VoCong3ID, h.VoCong4ID].includes(vc.ID))) return tbErr(ws, M, "Vo cong dang duoc trang bi");
            if (!truVP("VatPhamTieuThuList", "VP_HUYEN_THAN_LENH", cfgOT().HuyenKhiNeedCheTac || 100)) return tbErr(ws, M, "Khong du Huyen Than Lenh");
            u.VoCongList.splice(u.VoCongList.indexOf(vc), 1);
            const name = HK_TEN[Math.floor(Math.random() * HK_TEN.length)], L = u.HuyenKhiList;
            const hk = { ID: 1 + Math.max(0, ...L.map((x) => x.ID)), Name: name, ChienHonID: 0, GID: 1, Level: 1, EffName: "E" + name };
            L.push(hk);
            db.save();
            send(ws, M, {
              ErrorCode: 0,
              ErrorMessage: null,
              PhanThuongList: [{ Name: name, Count: 1, Level: 1, Loai: 17, ID: hk.ID, Hero: false, TyLe: 0 }],
              UpdateUserInfo: upCH({ VoCongList: u.VoCongList })
            });
          },
          // Cuong hoa: hy sinh 1 Huyen Khi cung loai, cung cap, chua gan -> +1 cap (toi da 3). Ti le 100%: GUESS
          RequestThangCapHuyenKhi(ws, d) {
            d = d || {};
            log("== ThangCapHK", JSON.stringify(d));
            const M = "NotifyThangCapHuyenKhi", L = db.user.HuyenKhiList;
            const hk = L.find((x) => x.ID === d.huyenKhiThangCap), hy = L.find((x) => x.ID === d.huyenKhiDot);
            if (!hk || !hy || hk === hy) return tbErr(ws, M, "Chua chon Huyen Khi");
            if (hk.Level >= 3) return tbErr(ws, M, "Huyen Khi da cap toi da");
            if (hy.ChienHonID || hy.Level !== hk.Level || (cfgHK()[hy.Name] || {}).Loai !== (cfgHK()[hk.Name] || {}).Loai) return tbErr(ws, M, "Huyen Khi hy sinh khong hop le");
            L.splice(L.indexOf(hy), 1);
            hk.Level += 1;
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, huyenKhiThangCap: hk.ID, UpdateInfo: upCH() });
          },
          // Gan Huyen Khi vao o 1/2 cua chien hon (mo o o cap 100/200). huyenKhiId 0 = thao (GUESS)
          RequestTrangBiHuyenKhi(ws, d) {
            d = d || {};
            log("== TrangBiHK", JSON.stringify(d));
            const M = "NotifyTrangBiHuyenKhi", u = db.user, O = cfgOT(), o = d.hk === 2 ? 2 : 1;
            const ch = u.ChienHonList.find((c) => c.ID === d.chienHonId);
            if (!ch) return tbErr(ws, M, "Khong co Chien Hon");
            if (ch.Level < (o === 1 ? O.LevelChienHonUnlockHK1 || 10 : O.LevelChienHonUnlockHK2 || 20)) return tbErr(ws, M, "Chien Hon chua du cap mo o");
            const hk = d.huyenKhiId ? u.HuyenKhiList.find((x) => x.ID === d.huyenKhiId) : null;
            if (d.huyenKhiId && !hk) return tbErr(ws, M, "Khong co Huyen Khi");
            const key = "HuyenKhi" + o + "ID";
            const cu = u.HuyenKhiList.find((x) => x.ID === ch[key]);
            if (cu) cu.ChienHonID = 0;
            if (hk) {
              const chCu = u.ChienHonList.find((c) => c.ID === hk.ChienHonID);
              if (chCu) {
                for (const k of ["HuyenKhi1ID", "HuyenKhi2ID"]) if (chCu[k] === hk.ID) chCu[k] = 0;
              }
              hk.ChienHonID = ch.ID;
            }
            ch[key] = hk ? hk.ID : 0;
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, UpdateInfo: upCH() });
          },
          // Hoang Kim: do pham Giap, bac n ton 100 x n Tinh Kim (so tren man client), chi so chinh x (1 + bac)
          RequestSetTrangBiHoangKim(ws, d) {
            d = d || {};
            log("== HoangKim", JSON.stringify(d));
            const M = "NotifySetTrangBiHoangKim", tb = db.user.TrangBiList.find((v) => v.ID === d.TrangBiID);
            if (!tb) return tbErr(ws, M, "Khong co trang bi");
            if (tbHang(tb.Name) < 3) return tbErr(ws, M, "Chi do pham Giap");
            const can = 100 * ((tb.HoangKim || 0) + 1);
            if (!truVP("VatPhamTieuThuList", "VP_TINH_KIM", can)) return tbErr(ws, M, "Khong du Tinh Kim");
            tb.HoangKim = (tb.HoangKim || 0) + 1;
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, updateInfo: upTB(), TrangBiID: tb.ID });
          },
          // Ghep manh: 5/15/30 manh theo pham -> trang bi moi cap 1
          RequestGhepManhTrangBi(ws, d) {
            d = d || {};
            log("== GhepManh", JSON.stringify(d));
            const M = "NotifyGhepManhTrangBi", id = typeof d === "number" ? d : d.ManhID;
            const m = db.user.ManhTrangBiList.find((v) => v.ID === id), code = m && manhTen(m.Name);
            if (!m || !cfgTB()[code]) return tbErr(ws, M, "Khong co manh");
            if (!truVP("ManhTrangBiList", m.Name, ghepCan(code))) return tbErr(ws, M, "Chua du manh");
            tbNew(code, 1);
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, TrangBiName: code, UpdateInfo: upTB() });
          },
          // Ghep manh vo cong: MVC_X -> VC_X; so manh theo Hang (client GetManhVoCongCanDeGhep: 5/15/30)
          RequestGhepManhVoCong(ws, d) {
            d = d || {};
            log("== GhepManhVC", JSON.stringify(d));
            const M = "NotifyGhepManhVoCong", id = typeof d === "number" ? d : d.ManhID;
            const m = db.user.ManhVoCongList.find((v) => v.ID === id);
            const code = m && m.Name.startsWith("MVC_") ? "VC_" + m.Name.slice(4) : null, vc = code && cfgVC()[code];
            if (!vc) return tbErr(ws, M, "Khong co manh vo cong");
            const can = [5, 15, 30][(vc.Hang | 0) - 1] || 30, lan = Math.max(1, Math.min(d.Count | 0 || 1, Math.floor(m.Quantity / can)));
            if (!truVP("ManhVoCongList", m.Name, can * lan)) return tbErr(ws, M, "Chua du manh");
            for (let i = 0; i < lan; i++) themVatPham(code, 1);
            const dh = db.user.DanhHieu || (db.user.DanhHieu = {});
            dh.LuotGhepVC = (dh.LuotGhepVC || 0) + lan;
            ttCapNhat();
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, TrangBiName: code, UpdateInfo: { ...upAll(), DanhHieu: db.user.DanhHieu } });
          },
          // Phan ra: do trong kho -> manh (nua so manh can ghep, GUESS)
          RequestPhanRaTrangBi(ws, d) {
            d = d || {};
            log("== PhanRa", JSON.stringify(d));
            const ids = new Set(d.TrangBiList || []), L = db.user.TrangBiList, pt = [];
            for (const tb of L.filter((t) => ids.has(t.ID) && !t.HID)) {
              const n = Math.ceil(ghepCan(tb.Name) / 2);
              const m = themVP("ManhTrangBiList", "M" + tb.Name, n);
              pt.push({ Name: "M" + m.Name, Count: n, Level: 1, Loai: 12, ID: m.ID, Hero: false, TyLe: 0 });
              L.splice(L.indexOf(tb), 1);
            }
            db.save();
            const up = upTB();
            send(ws, "NotifyPhanRaTrangBi", { ErrorCode: 0, ErrorMessage: null, PhanThuongList: pt, UpdateInfo: up, UpdateUserInfo: up });
          },
          // ---- Doi ho tro (Bat Quai Tran, 8 o) va Thien Cang Tran (14 o, chi de kich duyen)
          RequestSetDoiHinhHoTro(ws, d) {
            datOHoTro(ws, d, "ListHoTro", "NotifySetDoiHinhHoTro");
          },
          RequestSetDoiHinhThienCangTran(ws, d) {
            datOHoTro(ws, d, "ListThienCang", "NotifySetDoiHinhThienCangTran");
          },
          RequestOpenDoiHinhHoTro(ws, d) {
            moOHoTro(ws, d, "ListHoTro", "NotifyOpenDoiHinhHoTro");
          },
          RequestOpenDoiHinhThienCangTran(ws, d) {
            moOHoTro(ws, d, "ListThienCang", "NotifyOpenDoiHinhThienCangTran");
          },
          // Chon so do Bat Quai: lan dau mien phi, doi sau ton KNBCanDoi vang
          RequestSetSoDoBatQuaiTran(ws, d) {
            d = d || {};
            log("== SetSoDoBatQuai", JSON.stringify(d));
            const M = "NotifySetSoDoBatQuaiTran", t = +d.SoDoType || 0, dh = db.user.DoiHinh, g = db.user.Gamer;
            const cfg = (cfgOT().BatQuaiConfig || {})[BQ_SODO[t]];
            if (!cfg) return tbErr(ws, M, "So do khong hop le");
            if (dh.BatQuaiTranType && dh.BatQuaiTranType !== t) {
              if (g.Vang < cfg.KNBCanDoi) return tbErr(ws, M, "Khong du vang");
              g.Vang -= cfg.KNBCanDoi;
            }
            dh.BatQuaiTranType = t;
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, newSoDoType: t, UpdateInfo: { ErrorCode: 0, Gamer: g, DoiHinh: dh } });
          },
          // Cuong hoa o Bat Quai: phai mo het 8 o, +1 cap (toi da theo ChiSoSlot), ton 1 VP_BAT_QUAI_TRAN_DO (client PopupSoDoBatQuai)
          RequestCuongHoaBatQuaiTran(ws, d) {
            var _a;
            d = d || {};
            log("== CuongHoaBatQuai", JSON.stringify(d));
            const M = "NotifyCuongHoaBatQuaiTran", dh = db.user.DoiHinh, slot = Math.max(0, Math.min(7, (+d.Slot || 1) - 1));
            const vp = db.user.VatPhamTieuThuList.find((v) => v.ID === d.VatPhamID);
            if (dh.ListHoTro.includes(-1)) return tbErr(ws, M, "Phai mo het cac o");
            const key = "CuongHoa_Slot" + (slot + 1);
            if ((dh[key] || 1) >= (((_a = (cfgOT().BatQuaiConfig || {}).BQT_THANH_LONG) == null ? void 0 : _a.ChiSoSlot1) || []).length) return tbErr(ws, M, "Da toi da");
            if (!vp || vp.Name !== "VP_BAT_QUAI_TRAN_DO" || !truVP("VatPhamTieuThuList", vp.Name, 1)) return tbErr(ws, M, "Khong du vat pham");
            dh[key] = (dh[key] || 1) + 1;
            db.save();
            send(ws, M, { ErrorCode: 0, ErrorMessage: null, Slot: slot + 1, UpdateInfo: { ErrorCode: 0, DoiHinh: dh, VatPhamTieuThuList: db.user.VatPhamTieuThuList } });
          },
          // Chien thuat: client gui ca HeroData, chi lay TrangThai
          RequestSetHeroData(ws, d) {
            d = d || {};
            log("== SetHeroData", JSON.stringify({ HID: d.HID, TrangThai: d.TrangThai }));
            const h = db.user.HeroList.find((x) => x.HID === d.HID);
            if (!h) return send(ws, "NotifySetHeroData", { ErrorCode: 1, ErrorMessage: "Khong co de tu" });
            if (d.TrangThai) h.TrangThai = { ...h.TrangThai, ...d.TrangThai };
            db.save();
            send(ws, "NotifySetHeroData", { ErrorCode: 0, ErrorMessage: null, HeroList: db.user.HeroList });
          },
          // Thiet lap rieng tung chieu (tab Chieu Thuc o man Chien thuat): muc tieu chieu, khi nao dung khi, khi nao ngung
          RequestSetVCSetting(ws, d) {
            d = d || {};
            log("== SetVCSetting", JSON.stringify(d));
            if (!d.HID || d.Type == null) return send(ws, "NotifySetVCSetting", { ErrorCode: 1, ErrorMessage: "Thieu du lieu" });
            const L = db.user.ListVCSetting = db.user.ListVCSetting || [];
            const p = d.Parameter || {};
            const v = { HID: d.HID, Type: d.Type, Parameter: {
              MucTieuChieu: p.MucTieuChieu | 0,
              DungKhi: p.DungKhi | 0,
              DungKhi_TieuChi_ThapHonPercent: +p.DungKhi_TieuChi_ThapHonPercent || 0,
              DongDoiMucTieuHoTros: Array.isArray(p.DongDoiMucTieuHoTros) ? p.DongDoiMucTieuHoTros : [],
              NgungDungKhi: p.NgungDungKhi | 0,
              NgungDungKhi_TieuChi_ThapHonPercent: +p.NgungDungKhi_TieuChi_ThapHonPercent || 0,
              MucTieuChieuSlots: Array.isArray(p.MucTieuChieuSlots) ? p.MucTieuChieuSlots : [0, 1, 2, 3]
            } };
            const i = L.findIndex((x) => x.HID === d.HID && x.Type === d.Type);
            if (i >= 0) L[i] = v;
            else L.push(v);
            db.save();
            send(ws, "NotifyDoiHinhSonMon", { ErrorCode: 0, ErrorMessage: null });
          },
          RequestSetVoCong(ws, d) {
            d = d || {};
            const vc = db.user.VoCongList.find((v) => v.ID === d.VoCongID);
            const hero = db.user.HeroList.find((h) => h.HID === d.HeroID);
            const loai = vc && (cfgVC()[vc.Name] || {}).LoaiSach;
            const slot = { CHIEU_THUC: "VoCong2ID", BO_PHAP: "VoCong3ID", NOI_CONG: "VoCong4ID" }[loai];
            if (!vc || !hero || !slot) return send(ws, "NotifySetVoCong", { ErrorCode: 1, ErrorMessage: "Khong lap duoc" });
            if (vc.HID) {
              const old = db.user.HeroList.find((h) => h.HID === vc.HID);
              if (old && old[slot] === vc.ID) old[slot] = 0;
            }
            const cur = db.user.VoCongList.find((v) => v.ID === hero[slot]);
            if (cur) cur.HID = 0;
            hero[slot] = vc.ID;
            vc.HID = hero.HID;
            db.save();
            send(ws, "NotifySetVoCong", { ErrorCode: 0, ErrorMessage: null, UpdateInfo: { ErrorCode: 0, HeroList: db.user.HeroList, VoCongList: db.user.VoCongList } });
          },
          RequestRegister(ws, d) {
            send(ws, "NotifyRegister", { ErrorCode: 0, ErrorMessage: null });
          }
        };
        let AUTO = {};
        try {
          AUTO = JSON.parse(fs.readFileSync(path.join("S:/", "data", "auto_map.json"), "utf8"));
        } catch {
        }
        let SCH = { classes: {}, enums: [] };
        try {
          SCH = JSON.parse(fs.readFileSync(path.join("S:/", "data", "schema.json"), "utf8"));
        } catch {
        }
        const ENUMS = new Set(SCH.enums);
        const zero = (t, depth = 0) => {
          if (t === "UserInfo") return uiSach();
          if (t.startsWith("List<") || t.endsWith("[]") || t.startsWith("Dictionary<")) return t.startsWith("Dictionary<") ? {} : [];
          if (/^(int|long|float|double|short|byte|uint|ulong|sbyte|ushort)$/.test(t) || ENUMS.has(t)) return 0;
          if (t === "bool") return false;
          if (t === "string") return "";
          if (t === "DateTime") return T0;
          const c = SCH.classes[t];
          if (!c || depth >= 3) return void 0;
          const o = {};
          for (const [k, tt] of Object.entries(c)) {
            const v = zero(tt, depth + 1);
            if (v !== void 0) o[k] = v;
          }
          return o;
        };
        Object.assign(handlers, lmHandlers(), ntHandlers(), napHandlers(), bchHandlers(), tlnHandlers(), ldHandlers(), hnHandlers(), gmHandlers(), ttHandlers());
        {
          const h0 = handlers.RequestFinishNhiemVuLienMinh;
          handlers.RequestFinishNhiemVuLienMinh = (ws, d) => {
            sendOk = false;
            const r = h0(ws, d);
            if (sendOk) {
              try {
                ntNop(db.user.Gamer.ID, 50);
                db.save();
              } catch {
              }
            }
            return r;
          };
        }
        {
          const h0 = handlers.RequestGetListOtherPlayer;
          if (h0) handlers.RequestGetListOtherPlayer = (ws, d) => {
            const r = h0(ws, d);
            try {
              const b = db.user.LMsv && db.user.LMsv.ntb;
              if (b && !ntHet(ntTick()) && (globalThis.__ntHien !== b.TimeStart || globalThis.__ntHienWs !== ws)) {
                globalThis.__ntHien = b.TimeStart;
                globalThis.__ntHienWs = ws;
                ntDayTu(ws);
                send(ws, "NotifySpawnNienThu", { ErrorCode: 0, ErrorMessage: null, NienThu: ntData(b) });
              }
            } catch {
            }
            return r;
          };
        }
        {
          const dayDs = (ws) => {
            if (!ws || ws.__chan || ws.readyState > 1) return;
            ws.__dsLuc = Date.now();
            try {
              handlers.RequestGetListOtherPlayer(ws, { Level: 1 });
            } catch (e) {
              log("!! day ds thanh", e.message);
            }
          };
          const gi = handlers.RequestGetInfo;
          if (gi) handlers.RequestGetInfo = (ws, d) => {
            const r = gi(ws, d);
            if (ws && !ws.__chan) {
              setTimeout(() => dayDs(ws), 1500);
              setTimeout(() => dayDs(ws), 5e3);
            }
            return r;
          };
          const hl = handlers.RequestHighlight;
          if (hl) handlers.RequestHighlight = (ws, d) => {
            const r = hl(ws, d);
            if (ws && !ws.__chan && Date.now() - (ws.__dsLuc || 0) > 2e4) dayDs(ws);
            return r;
          };
        }
        for (const [k, t] of Object.entries({ RequestDanhGiangHo: 0, RequestBatCoc: 3, RequestDanhDanhSon: 4, RequestVuotAiDanhSon: 4, RequestThachDau: 5, RequestDauLuanKiem: 6 })) {
          const h = handlers[k];
          if (!h) continue;
          handlers[k] = (ws, d) => {
            sendOk = false;
            const r = h(ws, d);
            if (sendOk) {
              try {
                lmNV(t);
                db.save();
              } catch {
              }
            }
            return r;
          };
        }
        for (const [k, key] of Object.entries(HDN_LENH)) {
          const h = handlers[k];
          if (h) handlers[k] = (ws, d) => {
            sendOk = false;
            const r = h(ws, d);
            if (sendOk) {
              const g = db.user.Gamer;
              g.GhiChuTrongNgay = g.GhiChuTrongNgay || "";
              if (!g.GhiChuTrongNgay.includes(key)) {
                g.GhiChuTrongNgay += key;
                db.save();
              }
            }
            return r;
          };
        }
        for (const [req, a] of Object.entries(AUTO)) {
          if (handlers[req]) continue;
          handlers[req] = (ws, d) => {
            let body;
            if (a.fields) {
              body = {};
              for (const [k, t] of Object.entries(a.fields)) {
                const v = zero(t);
                if (v !== void 0) body[k] = v;
              }
            } else body = { ...db.user };
            log("~~ tu dong", req, "->", a.notify);
            send(ws, a.notify, { ErrorCode: 0, ErrorMessage: null, ...body });
          };
        }
        function lz4Wrap(b) {
          const n = b.readInt32LE(0), c = b.readInt32LE(4), src = b.subarray(8, 8 + c);
          if (n === c) return src.toString("utf8");
          const out = Buffer.alloc(n);
          let i = 0, o = 0;
          while (i < src.length) {
            const tok = src[i++];
            let L = tok >> 4;
            if (L === 15) {
              let x;
              do {
                x = src[i++];
                L += x;
              } while (x === 255);
            }
            src.copy(out, o, i, i + L);
            i += L;
            o += L;
            if (i >= src.length) break;
            const off = src[i] | src[i + 1] << 8;
            i += 2;
            let m = tok & 15;
            if (m === 15) {
              let x;
              do {
                x = src[i++];
                m += x;
              } while (x === 255);
            }
            m += 4;
            for (let k = 0; k < m; k++, o++) out[o] = out[o - off];
          }
          return out.toString("utf8", 0, o);
        }
        for (const [k, h] of Object.entries(handlers)) handlers[k] = (ws, d) => {
          if (typeof d === "string" && /^[A-Za-z0-9+/=]{12,}$/.test(d)) {
            const b = Buffer.from(d, "base64");
            for (const f of [lz4Wrap, (x) => x.toString("utf8")]) {
              let ok = false;
              const t = (() => {
                try {
                  return f(b);
                } catch {
                  return "";
                }
              })();
              for (const c of ["{", "["]) {
                const i = t.indexOf(c, 8 * (f === lz4Wrap ? 0 : 1));
                if (i < 0) continue;
                try {
                  d = JSON.parse(t.slice(i));
                  ok = true;
                  break;
                } catch {
                }
              }
              if (ok) break;
            }
          }
          return h(ws, d);
        };
        return handlers;
      };
    }
  });

  // bang-sonmon.json
  var require_bang_sonmon = __commonJS({
    "bang-sonmon.json"(exports, module) {
      module.exports = { CHINH_SANH: { ten: "Chính Sảnh", L: [[0, 3500, 10, 0, 0, 0, 1e6], [0, 7e3, 20, 0, 110, 110, 0], [0, 14e3, 40, 0, 120, 120, 0], [0, 28e3, 60, 0, 140, 140, 0], [0, 56e3, 80, 0, 160, 160, 0], [0, 84e3, 120, 0, 180, 180, 0], [0, 112e3, 240, 0, 200, 200, 0], [0, 14e4, 360, 0, 220, 220, 0], [0, 154e3, 480, 0, 240, 240, 0], [0, 182e3, 600, 0, 260, 260, 0], [0, 189280, 1080, 0, 308, 308, 0], [0, 196560, 1560, 0, 356, 356, 0], [0, 203840, 2040, 0, 404, 404, 0], [0, 211120, 2520, 0, 452, 452, 0], [0, 218400, 3e3, 0, 500, 500, 0], [0, 225680, 3480, 0, 548, 548, 0], [0, 232960, 3960, 0, 596, 596, 0], [0, 240240, 4440, 0, 644, 644, 0], [0, 247520, 4920, 0, 692, 692, 0], [0, 254800, 5400, 0, 740, 740, 0], [0, 256620, 6360, 0, 836, 836, 0], [0, 258440, 7320, 0, 932, 932, 0], [0, 260260, 8280, 0, 1028, 1028, 0], [0, 262080, 9240, 0, 1124, 1124, 0], [0, 263900, 10200, 0, 1220, 1220, 0], [0, 265720, 11160, 0, 1316, 1316, 0], [0, 267540, 12120, 0, 1412, 1412, 0], [0, 269360, 13080, 0, 1508, 1508, 0], [0, 271180, 14040, 0, 1604, 1604, 0], [0, 273e3, 15e3, 0, 1700, 1700, 0], [0, 276640, 16920, 0, 2060, 2060, 0], [0, 280280, 18840, 0, 2420, 2420, 0], [0, 283920, 20760, 0, 2780, 2780, 0], [0, 287560, 22680, 0, 3140, 3140, 0], [0, 291200, 24600, 0, 3500, 3500, 0], [0, 294840, 26520, 0, 3860, 3860, 0], [0, 298480, 28440, 0, 4220, 4220, 0], [0, 302120, 30360, 0, 4580, 4580, 0], [0, 305760, 32280, 0, 4940, 4940, 0], [0, 309400, 34200, 0, 5300, 5300, 0], [0, 310492, 38040, 0, 5780, 5780, 0], [0, 311584, 41880, 0, 6260, 6260, 0], [0, 312676, 45720, 0, 6740, 6740, 0], [0, 313768, 49560, 0, 7220, 7220, 0], [0, 314860, 53400, 0, 7700, 7700, 0], [0, 315952, 57240, 0, 8180, 8180, 0], [0, 317044, 61080, 0, 8660, 8660, 0], [0, 318136, 64920, 0, 9140, 9140, 0], [0, 319228, 68760, 0, 9620, 9620, 0], [0, 320320, 72600, 0, 10100, 10100, 0], [0, 321776, 80280, 0, 11400, 11400, 0], [0, 323232, 87960, 0, 12700, 12700, 0], [0, 324688, 95640, 0, 14e3, 14e3, 0], [0, 326144, 103320, 0, 15300, 15300, 0], [0, 327600, 111e3, 0, 16600, 16600, 0], [0, 329056, 118680, 0, 17900, 17900, 0], [0, 330512, 126360, 0, 19200, 19200, 0], [0, 331968, 134040, 0, 20500, 20500, 0], [0, 333424, 141720, 0, 21800, 21800, 0], [0, 334880, 149400, 0, 23100, 23100, 0], [0, 337428, 157080, 0, 24800, 24800, 0], [0, 339976, 164760, 0, 26500, 26500, 0], [0, 342524, 172440, 0, 28200, 28200, 0], [0, 345072, 180120, 0, 29900, 29900, 0], [0, 347620, 187800, 0, 31600, 31600, 0], [0, 350168, 195480, 0, 33300, 33300, 0], [0, 352716, 203160, 0, 35e3, 35e3, 0], [0, 355264, 210840, 0, 36700, 36700, 0], [0, 357812, 218520, 0, 38400, 38400, 0], [0, 360360, 226200, 0, 40100, 24800, 0], [0, 368368, 230040, 0, 42300, 42300, 0], [0, 376376, 233880, 0, 44500, 44500, 0], [0, 384384, 237720, 0, 46700, 46700, 0], [0, 392392, 241560, 0, 48900, 48900, 0], [0, 400400, 245400, 0, 51100, 51100, 0], [0, 408408, 249240, 0, 53300, 53300, 0], [0, 416416, 253080, 0, 55500, 55500, 0], [0, 424424, 256920, 0, 57700, 57700, 0], [0, 432432, 260760, 0, 59900, 59900, 0], [0, 440440, 264600, 0, 62100, 62100, 0], [0, 449176, 266520, 0, 64600, 64600, 0], [0, 457912, 268440, 0, 67100, 67100, 0], [0, 466648, 270360, 0, 69600, 69600, 0], [0, 475384, 272280, 0, 72100, 72100, 0], [0, 484120, 274200, 0, 74600, 74600, 0], [0, 492856, 276120, 0, 77100, 77100, 0], [0, 501582, 278040, 0, 79600, 79600, 0], [0, 510328, 279960, 0, 82100, 82100, 0], [0, 519064, 281880, 0, 84600, 84600, 0], [0, 527800, 283800, 0, 87100, 87100, 0], [0, 547820, 284760, 0, 92100, 92100, 0], [0, 567840, 285720, 0, 97100, 97100, 0], [0, 587860, 286680, 0, 102100, 102100, 0], [0, 607880, 287640, 0, 107100, 107100, 0], [0, 627900, 288600, 0, 112100, 112100, 0], [0, 647920, 289560, 0, 117100, 117100, 0], [0, 667940, 290520, 0, 122100, 122100, 0], [0, 687960, 291480, 0, 127100, 127100, 0], [0, 707980, 292440, 0, 132100, 132100, 0], [0, 728e3, 293400, 0, 137100, 137100, 0], [0, 1e9, 293400, 0, 137100, 137100, 0]] }, TIEN_TRANG: { ten: "Tiền Trang", L: [[1e6, 1e6, 10, 1, 0, 0, 1e6], [15e5, 15e5, 20, 2, 110, 110, 0], [2e6, 2e6, 30, 3, 120, 120, 0], [25e5, 25e5, 40, 4, 140, 140, 0], [3e6, 3e6, 50, 5, 160, 160, 0], [35e5, 35e5, 60, 6, 180, 180, 0], [4e6, 4e6, 70, 7, 200, 200, 0], [45e5, 45e5, 80, 8, 220, 220, 0], [5e6, 5e6, 90, 9, 240, 240, 0], [55e5, 55e5, 100, 10, 260, 260, 0], [67e5, 67e5, 148, 12, 308, 308, 0], [79e5, 79e5, 196, 14, 356, 356, 0], [91e5, 91e5, 244, 16, 404, 404, 0], [103e5, 103e5, 292, 18, 452, 452, 0], [115e5, 115e5, 340, 20, 500, 500, 0], [127e5, 127e5, 388, 22, 548, 548, 0], [139e5, 139e5, 436, 24, 596, 596, 0], [151e5, 151e5, 484, 26, 644, 644, 0], [163e5, 163e5, 532, 28, 692, 692, 0], [175e5, 175e5, 580, 30, 740, 740, 0], [193e5, 193e5, 676, 33, 836, 836, 0], [211e5, 211e5, 772, 36, 932, 932, 0], [229e5, 229e5, 868, 39, 1028, 1028, 0], [247e5, 247e5, 964, 42, 1124, 1124, 0], [265e5, 265e5, 1060, 45, 1220, 1220, 0], [283e5, 283e5, 1156, 48, 1316, 1316, 0], [301e5, 301e5, 1252, 51, 1412, 1412, 0], [319e5, 319e5, 1348, 54, 1508, 1508, 0], [337e5, 337e5, 1444, 57, 1604, 1604, 0], [355e5, 355e5, 1540, 60, 1700, 1700, 0], [385e5, 385e5, 1732, 64, 2060, 2060, 0], [415e5, 415e5, 1924, 68, 2420, 2420, 0], [445e5, 445e5, 2116, 72, 2780, 2780, 0], [475e5, 475e5, 2308, 76, 3140, 3140, 0], [505e5, 505e5, 2500, 80, 3500, 3500, 0], [535e5, 535e5, 2692, 84, 3860, 3860, 0], [565e5, 565e5, 2884, 88, 4220, 4220, 0], [595e5, 595e5, 3076, 92, 4580, 4580, 0], [625e5, 625e5, 3268, 96, 4940, 4940, 0], [655e5, 655e5, 3460, 100, 5300, 5300, 0], [695e5, 695e5, 3844, 106, 5780, 5780, 0], [735e5, 735e5, 4228, 112, 6260, 6260, 0], [775e5, 775e5, 4612, 118, 6740, 6740, 0], [815e5, 815e5, 4996, 124, 7220, 7220, 0], [855e5, 855e5, 5380, 130, 7700, 7700, 0], [895e5, 895e5, 5764, 136, 8180, 8180, 0], [935e5, 935e5, 6148, 142, 8660, 8660, 0], [975e5, 975e5, 6532, 148, 9140, 9140, 0], [1015e5, 1015e5, 6916, 154, 9620, 9620, 0], [1055e5, 1055e5, 7300, 160, 10100, 10100, 0], [1115e5, 1115e5, 8068, 161, 11400, 11400, 0], [1175e5, 1175e5, 8836, 162, 12700, 12700, 0], [1235e5, 1235e5, 9604, 163, 14e3, 14e3, 0], [1295e5, 1295e5, 10372, 164, 15300, 15300, 0], [1355e5, 1355e5, 11140, 165, 16600, 16600, 0], [1415e5, 1415e5, 11908, 166, 17900, 17900, 0], [1475e5, 1475e5, 12676, 167, 19200, 19200, 0], [1535e5, 1535e5, 13444, 168, 20500, 20500, 0], [1595e5, 1595e5, 14212, 169, 21800, 21800, 0], [1655e5, 1655e5, 14980, 170, 23100, 23100, 0], [1695e5, 1695e5, 15748, 172, 24800, 24800, 0], [1735e5, 1735e5, 16516, 174, 26500, 26500, 0], [1775e5, 1775e5, 17284, 176, 28200, 28200, 0], [1815e5, 1815e5, 18052, 178, 29900, 29900, 0], [1855e5, 1855e5, 18820, 180, 31600, 31600, 0], [1895e5, 1895e5, 19588, 182, 33300, 33300, 0], [1935e5, 1935e5, 20356, 184, 35e3, 35e3, 0], [1975e5, 1975e5, 21124, 186, 36700, 36700, 0], [2015e5, 2015e5, 21892, 188, 38400, 38400, 0], [2055e5, 2055e5, 22660, 190, 40100, 24800, 0], [2085e5, 2085e5, 23044, 192, 42300, 42300, 0], [2115e5, 2115e5, 23428, 194, 44500, 44500, 0], [2145e5, 2145e5, 23812, 196, 46700, 46700, 0], [2175e5, 2175e5, 24196, 198, 48900, 48900, 0], [2205e5, 2205e5, 24580, 200, 51100, 51100, 0], [2235e5, 2235e5, 24964, 202, 53300, 53300, 0], [2265e5, 2265e5, 25348, 204, 55500, 55500, 0], [2295e5, 2295e5, 25732, 206, 57700, 57700, 0], [2325e5, 2325e5, 26116, 208, 59900, 59900, 0], [2355e5, 2355e5, 26500, 210, 62100, 62100, 0], [2373e5, 2373e5, 26692, 214, 64600, 64600, 0], [2391e5, 2391e5, 26884, 218, 67100, 67100, 0], [2409e5, 2409e5, 27076, 222, 69600, 69600, 0], [2427e5, 2427e5, 27268, 226, 72100, 72100, 0], [2445e5, 2445e5, 27460, 230, 74600, 74600, 0], [2463e5, 2463e5, 27652, 234, 77100, 77100, 0], [2481e5, 2481e5, 27844, 238, 79600, 79600, 0], [2499e5, 2499e5, 28036, 242, 82100, 82100, 0], [2517e5, 2517e5, 28228, 246, 84600, 84600, 0], [2535e5, 2535e5, 28420, 250, 87100, 87100, 0], [2547e5, 2547e5, 28612, 255, 92100, 92100, 0], [2559e5, 2559e5, 28804, 260, 97100, 97100, 0], [2571e5, 2571e5, 28996, 265, 102100, 102100, 0], [2583e5, 2583e5, 29188, 270, 107100, 107100, 0], [2595e5, 2595e5, 29380, 275, 112100, 112100, 0], [2607e5, 2607e5, 29572, 280, 117100, 117100, 0], [2619e5, 2619e5, 29764, 285, 122100, 122100, 0], [2631e5, 2631e5, 29956, 290, 127100, 127100, 0], [2643e5, 2643e5, 30148, 295, 132100, 132100, 0], [2655e5, 2655e5, 30340, 300, 137100, 137100, 0], [2655e5, 2655e5, 30340, 300, 137100, 137100, 0]] }, XUONG_GO: { ten: "Xưởng Gỗ", L: [[500, 500, 10, 1, 0, 0, 1e6], [1e3, 1e3, 20, 2, 110, 110, 0], [2e3, 2e3, 30, 3, 120, 120, 0], [4e3, 4e3, 40, 4, 140, 140, 0], [8e3, 8e3, 50, 5, 160, 160, 0], [12e3, 12e3, 60, 6, 180, 180, 0], [16e3, 16e3, 70, 7, 200, 200, 0], [2e4, 2e4, 80, 8, 220, 220, 0], [22e3, 22e3, 90, 9, 240, 240, 0], [26e3, 26e3, 100, 10, 260, 260, 0], [27040, 27040, 148, 12, 308, 308, 0], [28080, 28080, 196, 14, 356, 356, 0], [29120, 29120, 244, 16, 404, 404, 0], [30160, 30160, 292, 18, 452, 452, 0], [31200, 31200, 340, 20, 500, 500, 0], [32240, 32240, 388, 22, 548, 548, 0], [33280, 33280, 436, 24, 596, 596, 0], [34320, 34320, 484, 26, 644, 644, 0], [35360, 35360, 532, 28, 692, 692, 0], [36400, 36400, 580, 30, 740, 740, 0], [36660, 36660, 676, 33, 836, 836, 0], [36920, 36920, 772, 36, 932, 932, 0], [37180, 37180, 868, 39, 1028, 1028, 0], [37440, 37440, 964, 42, 1124, 1124, 0], [37700, 37700, 1060, 45, 1220, 1220, 0], [37960, 37960, 1156, 48, 1316, 1316, 0], [38220, 38220, 1252, 51, 1412, 1412, 0], [38480, 38480, 1348, 54, 1508, 1508, 0], [38740, 38740, 1444, 57, 1604, 1604, 0], [39e3, 39e3, 1540, 60, 1700, 1700, 0], [39520, 39520, 1732, 64, 2060, 2060, 0], [40040, 40040, 1924, 68, 2420, 2420, 0], [40560, 40560, 2116, 72, 2780, 2780, 0], [41080, 41080, 2308, 76, 3140, 3140, 0], [41600, 41600, 2500, 80, 3500, 3500, 0], [42120, 42120, 2692, 84, 3860, 3860, 0], [42640, 42640, 2884, 88, 4220, 4220, 0], [43160, 43160, 3076, 92, 4580, 4580, 0], [43680, 43680, 3268, 96, 4940, 4940, 0], [44200, 44200, 3460, 100, 5300, 5300, 0], [44356, 44356, 3844, 106, 5780, 5780, 0], [44512, 44512, 4228, 112, 6260, 6260, 0], [44668, 44668, 4612, 118, 6740, 6740, 0], [44824, 44824, 4996, 124, 7220, 7220, 0], [44980, 44980, 5380, 130, 7700, 7700, 0], [45136, 45136, 5764, 136, 8180, 8180, 0], [45292, 45292, 6148, 142, 8660, 8660, 0], [45448, 45448, 6532, 148, 9140, 9140, 0], [45604, 45604, 6916, 154, 9620, 9620, 0], [45760, 45760, 7300, 160, 10100, 10100, 0], [45968, 45968, 8068, 161, 11400, 11400, 0], [46176, 46176, 8836, 162, 12700, 12700, 0], [46384, 46384, 9604, 163, 14e3, 14e3, 0], [46592, 46592, 10372, 164, 15300, 15300, 0], [46800, 46800, 11140, 165, 16600, 16600, 0], [47008, 47008, 11908, 166, 17900, 17900, 0], [47216, 47216, 12676, 167, 19200, 19200, 0], [47424, 47424, 13444, 168, 20500, 20500, 0], [47632, 47632, 14212, 169, 21800, 21800, 0], [47840, 47840, 14980, 170, 23100, 23100, 0], [48204, 48204, 15748, 172, 24800, 24800, 0], [48568, 48568, 16516, 174, 26500, 26500, 0], [48932, 48932, 17284, 176, 28200, 28200, 0], [49296, 49296, 18052, 178, 29900, 29900, 0], [49660, 49660, 18820, 180, 31600, 31600, 0], [50024, 50024, 19588, 182, 33300, 33300, 0], [50388, 50388, 20356, 184, 35e3, 35e3, 0], [50752, 50752, 21124, 186, 36700, 36700, 0], [51116, 51116, 21892, 188, 38400, 38400, 0], [51480, 51480, 22660, 190, 40100, 24800, 0], [52624, 52624, 23044, 192, 42300, 42300, 0], [53768, 53768, 23428, 194, 44500, 44500, 0], [54912, 54912, 23812, 196, 46700, 46700, 0], [56056, 56056, 24196, 198, 48900, 48900, 0], [57200, 57200, 24580, 200, 51100, 51100, 0], [58344, 58344, 24964, 202, 53300, 53300, 0], [59488, 59488, 25348, 204, 55500, 55500, 0], [60632, 60632, 25732, 206, 57700, 57700, 0], [61776, 61776, 26116, 208, 59900, 59900, 0], [62920, 62920, 26500, 210, 62100, 62100, 0], [64168, 64168, 26692, 214, 64600, 64600, 0], [65416, 65416, 26884, 218, 67100, 67100, 0], [66664, 66664, 27076, 222, 69600, 69600, 0], [67912, 67912, 27268, 226, 72100, 72100, 0], [69160, 69160, 27460, 230, 74600, 74600, 0], [70408, 70408, 27652, 234, 77100, 77100, 0], [71656, 71656, 27844, 238, 79600, 79600, 0], [72904, 72904, 28036, 242, 82100, 82100, 0], [74152, 74152, 28228, 246, 84600, 84600, 0], [75400, 75400, 28420, 250, 87100, 87100, 0], [78260, 78260, 28612, 255, 92100, 92100, 0], [81120, 81120, 28804, 260, 97100, 97100, 0], [83980, 83980, 28996, 265, 102100, 102100, 0], [86840, 86840, 29188, 270, 107100, 107100, 0], [89700, 89700, 29380, 275, 112100, 112100, 0], [92560, 92560, 29572, 280, 117100, 117100, 0], [95420, 95420, 29764, 285, 122100, 122100, 0], [98280, 98280, 29956, 290, 127100, 127100, 0], [101140, 101140, 30148, 295, 132100, 132100, 0], [104e3, 104e3, 30340, 300, 137100, 137100, 0], [104e3, 104e3, 30340, 300, 137100, 137100, 0]] }, XUONG_DA: { ten: "Xưởng Đá", L: [[500, 500, 10, 1, 0, 0, 1e6], [1e3, 1e3, 20, 2, 110, 110, 0], [2e3, 2e3, 30, 3, 120, 120, 0], [4e3, 4e3, 40, 4, 140, 140, 0], [8e3, 8e3, 50, 5, 160, 160, 0], [12e3, 12e3, 60, 6, 180, 180, 0], [16e3, 16e3, 70, 7, 200, 200, 0], [2e4, 2e4, 80, 8, 220, 220, 0], [22e3, 22e3, 90, 9, 240, 240, 0], [26e3, 26e3, 100, 10, 260, 260, 0], [27040, 27040, 148, 12, 308, 308, 0], [28080, 28080, 196, 14, 356, 356, 0], [29120, 29120, 244, 16, 404, 404, 0], [30160, 30160, 292, 18, 452, 452, 0], [31200, 31200, 340, 20, 500, 500, 0], [32240, 32240, 388, 22, 548, 548, 0], [33280, 33280, 436, 24, 596, 596, 0], [34320, 34320, 484, 26, 644, 644, 0], [35360, 35360, 532, 28, 692, 692, 0], [36400, 36400, 580, 30, 740, 740, 0], [36660, 36660, 676, 33, 836, 836, 0], [36920, 36920, 772, 36, 932, 932, 0], [37180, 37180, 868, 39, 1028, 1028, 0], [37440, 37440, 964, 42, 1124, 1124, 0], [37700, 37700, 1060, 45, 1220, 1220, 0], [37960, 37960, 1156, 48, 1316, 1316, 0], [38220, 38220, 1252, 51, 1412, 1412, 0], [38480, 38480, 1348, 54, 1508, 1508, 0], [38740, 38740, 1444, 57, 1604, 1604, 0], [39e3, 39e3, 1540, 60, 1700, 1700, 0], [39520, 39520, 1732, 64, 2060, 2060, 0], [40040, 40040, 1924, 68, 2420, 2420, 0], [40560, 40560, 2116, 72, 2780, 2780, 0], [41080, 41080, 2308, 76, 3140, 3140, 0], [41600, 41600, 2500, 80, 3500, 3500, 0], [42120, 42120, 2692, 84, 3860, 3860, 0], [42640, 42640, 2884, 88, 4220, 4220, 0], [43160, 43160, 3076, 92, 4580, 4580, 0], [43680, 43680, 3268, 96, 4940, 4940, 0], [44200, 44200, 3460, 100, 5300, 5300, 0], [44356, 44356, 3844, 106, 5780, 5780, 0], [44512, 44512, 4228, 112, 6260, 6260, 0], [44668, 44668, 4612, 118, 6740, 6740, 0], [44824, 44824, 4996, 124, 7220, 7220, 0], [44980, 44980, 5380, 130, 7700, 7700, 0], [45136, 45136, 5764, 136, 8180, 8180, 0], [45292, 45292, 6148, 142, 8660, 8660, 0], [45448, 45448, 6532, 148, 9140, 9140, 0], [45604, 45604, 6916, 154, 9620, 9620, 0], [45760, 45760, 7300, 160, 10100, 10100, 0], [45968, 45968, 8068, 161, 11400, 11400, 0], [46176, 46176, 8836, 162, 12700, 12700, 0], [46384, 46384, 9604, 163, 14e3, 14e3, 0], [46592, 46592, 10372, 164, 15300, 15300, 0], [46800, 46800, 11140, 165, 16600, 16600, 0], [47008, 47008, 11908, 166, 17900, 17900, 0], [47216, 47216, 12676, 167, 19200, 19200, 0], [47424, 47424, 13444, 168, 20500, 20500, 0], [47632, 47632, 14212, 169, 21800, 21800, 0], [47840, 47840, 14980, 170, 23100, 23100, 0], [48204, 48204, 15748, 172, 24800, 24800, 0], [48568, 48568, 16516, 174, 26500, 26500, 0], [48932, 48932, 17284, 176, 28200, 28200, 0], [49296, 49296, 18052, 178, 29900, 29900, 0], [49660, 49660, 18820, 180, 31600, 31600, 0], [50024, 50024, 19588, 182, 33300, 33300, 0], [50388, 50388, 20356, 184, 35e3, 35e3, 0], [50752, 50752, 21124, 186, 36700, 36700, 0], [51116, 51116, 21892, 188, 38400, 38400, 0], [51480, 51480, 22660, 190, 40100, 24800, 0], [52624, 52624, 23044, 192, 42300, 42300, 0], [53768, 53768, 23428, 194, 44500, 44500, 0], [54912, 54912, 23812, 196, 46700, 46700, 0], [56056, 56056, 24196, 198, 48900, 48900, 0], [57200, 57200, 24580, 200, 51100, 51100, 0], [58344, 58344, 24964, 202, 53300, 53300, 0], [59488, 59488, 25348, 204, 55500, 55500, 0], [60632, 60632, 25732, 206, 57700, 57700, 0], [61776, 61776, 26116, 208, 59900, 59900, 0], [62920, 62920, 26500, 210, 62100, 62100, 0], [64168, 64168, 26692, 214, 64600, 64600, 0], [65416, 65416, 26884, 218, 67100, 67100, 0], [66664, 66664, 27076, 222, 69600, 69600, 0], [67912, 67912, 27268, 226, 72100, 72100, 0], [69160, 69160, 27460, 230, 74600, 74600, 0], [70408, 70408, 27652, 234, 77100, 77100, 0], [71656, 71656, 27844, 238, 79600, 79600, 0], [72904, 72904, 28036, 242, 82100, 82100, 0], [74152, 74152, 28228, 246, 84600, 84600, 0], [75400, 75400, 28420, 250, 87100, 87100, 0], [78260, 78260, 28612, 255, 92100, 92100, 0], [81120, 81120, 28804, 260, 97100, 97100, 0], [83980, 83980, 28996, 265, 102100, 102100, 0], [86840, 86840, 29188, 270, 107100, 107100, 0], [89700, 89700, 29380, 275, 112100, 112100, 0], [92560, 92560, 29572, 280, 117100, 117100, 0], [95420, 95420, 29764, 285, 122100, 122100, 0], [98280, 98280, 29956, 290, 127100, 127100, 0], [101140, 101140, 30148, 295, 132100, 132100, 0], [104e3, 104e3, 30340, 300, 137100, 137100, 0], [104e3, 104e3, 30340, 300, 137100, 137100, 0]] }, NHA_BEP: { ten: "Nhà Bếp", L: [[2, 2, 10, 1, 0, 0, 1e6], [2, 2, 20, 2, 110, 110, 0], [2, 2, 30, 3, 120, 120, 0], [2, 2, 40, 4, 140, 140, 0], [2, 2, 50, 5, 160, 160, 0], [3, 3, 60, 6, 180, 180, 0], [3, 3, 70, 7, 200, 200, 0], [3, 3, 80, 8, 220, 220, 0], [3, 3, 90, 9, 240, 240, 0], [3, 3, 100, 10, 260, 260, 0], [4, 4, 148, 12, 308, 308, 0], [4, 4, 196, 14, 356, 356, 0], [4, 4, 244, 16, 404, 404, 0], [4, 4, 292, 18, 452, 452, 0], [4, 4, 340, 20, 500, 500, 0], [5, 5, 388, 22, 548, 548, 0], [5, 5, 436, 24, 596, 596, 0], [5, 5, 484, 26, 644, 644, 0], [5, 5, 532, 28, 692, 692, 0], [5, 5, 580, 30, 740, 740, 0], [6, 6, 676, 33, 836, 836, 0], [6, 6, 772, 36, 932, 932, 0], [6, 6, 868, 39, 1028, 1028, 0], [6, 6, 964, 42, 1124, 1124, 0], [6, 6, 1060, 45, 1220, 1220, 0], [7, 7, 1156, 48, 1316, 1316, 0], [7, 7, 1252, 51, 1412, 1412, 0], [7, 7, 1348, 54, 1508, 1508, 0], [7, 7, 1444, 57, 1604, 1604, 0], [7, 7, 1540, 60, 1700, 1700, 0], [8, 8, 1732, 64, 2060, 2060, 0], [8, 8, 1924, 68, 2420, 2420, 0], [8, 8, 2116, 72, 2780, 2780, 0], [8, 8, 2308, 76, 3140, 3140, 0], [8, 8, 2500, 80, 3500, 3500, 0], [9, 9, 2692, 84, 3860, 3860, 0], [9, 9, 2884, 88, 4220, 4220, 0], [9, 9, 3076, 92, 4580, 4580, 0], [9, 9, 3268, 96, 4940, 4940, 0], [9, 9, 3460, 100, 5300, 5300, 0], [10, 10, 3844, 106, 5780, 5780, 0], [10, 10, 4228, 112, 6260, 6260, 0], [10, 10, 4612, 118, 6740, 6740, 0], [10, 10, 4996, 124, 7220, 7220, 0], [10, 10, 5380, 130, 7700, 7700, 0], [11, 11, 5764, 136, 8180, 8180, 0], [11, 11, 6148, 142, 8660, 8660, 0], [11, 11, 6532, 148, 9140, 9140, 0], [11, 11, 6916, 154, 9620, 9620, 0], [11, 11, 7300, 160, 10100, 10100, 0], [12, 12, 8068, 161, 11400, 11400, 0], [12, 12, 8836, 162, 12700, 12700, 0], [12, 12, 9604, 163, 14e3, 14e3, 0], [12, 12, 10372, 164, 15300, 15300, 0], [12, 12, 11140, 165, 16600, 16600, 0], [13, 13, 11908, 166, 17900, 17900, 0], [13, 13, 12676, 167, 19200, 19200, 0], [13, 13, 13444, 168, 20500, 20500, 0], [13, 13, 14212, 169, 21800, 21800, 0], [13, 13, 14980, 170, 23100, 23100, 0], [14, 14, 15748, 172, 24800, 24800, 0], [14, 14, 16516, 174, 26500, 26500, 0], [14, 14, 17284, 176, 28200, 28200, 0], [14, 14, 18052, 178, 29900, 29900, 0], [14, 14, 18820, 180, 31600, 31600, 0], [15, 15, 19588, 182, 33300, 33300, 0], [15, 15, 20356, 184, 35e3, 35e3, 0], [15, 15, 21124, 186, 36700, 36700, 0], [15, 15, 21892, 188, 38400, 38400, 0], [15, 15, 22660, 190, 40100, 24800, 0], [16, 16, 23044, 192, 42300, 42300, 0], [16, 16, 23428, 194, 44500, 44500, 0], [16, 16, 23812, 196, 46700, 46700, 0], [16, 16, 24196, 198, 48900, 48900, 0], [16, 16, 24580, 200, 51100, 51100, 0], [17, 17, 24964, 202, 53300, 53300, 0], [17, 17, 25348, 204, 55500, 55500, 0], [17, 17, 25732, 206, 57700, 57700, 0], [17, 17, 26116, 208, 59900, 59900, 0], [17, 17, 26500, 210, 62100, 62100, 0], [18, 18, 26692, 214, 64600, 64600, 0], [18, 18, 26884, 218, 67100, 67100, 0], [18, 18, 27076, 222, 69600, 69600, 0], [18, 18, 27268, 226, 72100, 72100, 0], [18, 18, 27460, 230, 74600, 74600, 0], [19, 19, 27652, 234, 77100, 77100, 0], [19, 19, 27844, 238, 79600, 79600, 0], [19, 19, 28036, 242, 82100, 82100, 0], [19, 19, 28228, 246, 84600, 84600, 0], [19, 19, 28420, 250, 87100, 87100, 0], [20, 20, 28612, 255, 92100, 92100, 0], [21, 21, 28804, 260, 97100, 97100, 0], [22, 22, 28996, 265, 102100, 102100, 0], [23, 23, 29188, 270, 107100, 107100, 0], [24, 24, 29380, 275, 112100, 112100, 0], [25, 25, 29572, 280, 117100, 117100, 0], [26, 26, 29764, 285, 122100, 122100, 0], [27, 27, 29956, 290, 127100, 127100, 0], [28, 28, 30148, 295, 132100, 132100, 0], [30, 30, 30340, 300, 137100, 137100, 0], [30, 30, 30340, 300, 137100, 137100, 0]] }, VUON_THUOC: { ten: "Vườn Thuốc", L: [[5, 5, 10, 1, 0, 0, 1e6], [5, 5, 20, 2, 110, 110, 0], [5, 5, 30, 3, 120, 120, 0], [5, 5, 40, 4, 140, 140, 0], [5, 5, 50, 5, 160, 160, 0], [6, 6, 60, 6, 180, 180, 0], [6, 6, 70, 7, 200, 200, 0], [6, 6, 80, 8, 220, 220, 0], [6, 6, 90, 9, 240, 240, 0], [6, 6, 100, 10, 260, 260, 0], [7, 7, 148, 12, 308, 308, 0], [7, 7, 196, 14, 356, 356, 0], [7, 7, 244, 16, 404, 404, 0], [7, 7, 292, 18, 452, 452, 0], [7, 7, 340, 20, 500, 500, 0], [8, 8, 388, 22, 548, 548, 0], [8, 8, 436, 24, 596, 596, 0], [8, 8, 484, 26, 644, 644, 0], [8, 8, 532, 28, 692, 692, 0], [8, 8, 580, 30, 740, 740, 0], [9, 9, 676, 33, 836, 836, 0], [9, 9, 772, 36, 932, 932, 0], [9, 9, 868, 39, 1028, 1028, 0], [9, 9, 964, 42, 1124, 1124, 0], [9, 9, 1060, 45, 1220, 1220, 0], [10, 10, 1156, 48, 1316, 1316, 0], [10, 10, 1252, 51, 1412, 1412, 0], [10, 10, 1348, 54, 1508, 1508, 0], [10, 10, 1444, 57, 1604, 1604, 0], [10, 10, 1540, 60, 1700, 1700, 0], [11, 11, 1732, 64, 2060, 2060, 0], [12, 12, 1924, 68, 2420, 2420, 0], [13, 13, 2116, 72, 2780, 2780, 0], [14, 14, 2308, 76, 3140, 3140, 0], [15, 15, 2500, 80, 3500, 3500, 0], [16, 16, 2692, 84, 3860, 3860, 0], [17, 17, 2884, 88, 4220, 4220, 0], [18, 18, 3076, 92, 4580, 4580, 0], [19, 19, 3268, 96, 4940, 4940, 0], [20, 20, 3460, 100, 5300, 5300, 0], [21, 21, 3844, 106, 5780, 5780, 0], [22, 22, 4228, 112, 6260, 6260, 0], [23, 23, 4612, 118, 6740, 6740, 0], [24, 24, 4996, 124, 7220, 7220, 0], [25, 25, 5380, 130, 7700, 7700, 0], [26, 26, 5764, 136, 8180, 8180, 0], [27, 27, 6148, 142, 8660, 8660, 0], [28, 28, 6532, 148, 9140, 9140, 0], [29, 29, 6916, 154, 9620, 9620, 0], [30, 30, 7300, 160, 10100, 10100, 0], [31, 31, 8068, 161, 11400, 11400, 0], [32, 32, 8836, 162, 12700, 12700, 0], [33, 33, 9604, 163, 14e3, 14e3, 0], [34, 34, 10372, 164, 15300, 15300, 0], [35, 35, 11140, 165, 16600, 16600, 0], [36, 36, 11908, 166, 17900, 17900, 0], [37, 37, 12676, 167, 19200, 19200, 0], [38, 38, 13444, 168, 20500, 20500, 0], [39, 39, 14212, 169, 21800, 21800, 0], [40, 40, 14980, 170, 23100, 23100, 0], [41, 41, 15748, 172, 24800, 24800, 0], [42, 42, 16516, 174, 26500, 26500, 0], [43, 43, 17284, 176, 28200, 28200, 0], [44, 44, 18052, 178, 29900, 29900, 0], [45, 45, 18820, 180, 31600, 31600, 0], [46, 46, 19588, 182, 33300, 33300, 0], [47, 47, 20356, 184, 35e3, 35e3, 0], [48, 48, 21124, 186, 36700, 36700, 0], [49, 49, 21892, 188, 38400, 38400, 0], [50, 50, 22660, 190, 40100, 24800, 0], [51, 51, 23044, 192, 42300, 42300, 0], [52, 52, 23428, 194, 44500, 44500, 0], [53, 53, 23812, 196, 46700, 46700, 0], [54, 54, 24196, 198, 48900, 48900, 0], [55, 55, 24580, 200, 51100, 51100, 0], [56, 56, 24964, 202, 53300, 53300, 0], [57, 57, 25348, 204, 55500, 55500, 0], [58, 58, 25732, 206, 57700, 57700, 0], [59, 59, 26116, 208, 59900, 59900, 0], [60, 60, 26500, 210, 62100, 62100, 0], [61, 61, 26692, 214, 64600, 64600, 0], [62, 62, 26884, 218, 67100, 67100, 0], [63, 63, 27076, 222, 69600, 69600, 0], [64, 64, 27268, 226, 72100, 72100, 0], [65, 65, 27460, 230, 74600, 74600, 0], [66, 66, 27652, 234, 77100, 77100, 0], [67, 67, 27844, 238, 79600, 79600, 0], [68, 68, 28036, 242, 82100, 82100, 0], [69, 69, 28228, 246, 84600, 84600, 0], [70, 70, 28420, 250, 87100, 87100, 0], [71, 71, 28612, 255, 92100, 92100, 0], [72, 72, 28804, 260, 97100, 97100, 0], [73, 73, 28996, 265, 102100, 102100, 0], [74, 74, 29188, 270, 107100, 107100, 0], [75, 75, 29380, 275, 112100, 112100, 0], [76, 76, 29572, 280, 117100, 117100, 0], [77, 77, 29764, 285, 122100, 122100, 0], [78, 78, 29956, 290, 127100, 127100, 0], [79, 79, 30148, 295, 132100, 132100, 0], [80, 80, 30340, 300, 137100, 137100, 0], [80, 80, 30340, 300, 137100, 137100, 0]] } };
    }
  });

  // bang-cuahang.json
  var require_bang_cuahang = __commonJS({
    "bang-cuahang.json"(exports, module) {
      module.exports = [{ CodeName: "VK_HUYEN_THIET_TRONG_KIEM", TenHienThi: "Huyền Thiết Trọng Kiếm", Count: 5, DiemCan: 5500, Loai: 12, Level: 1 }, { CodeName: "VK_NGU_TRUONG_KIEM", TenHienThi: "Ngư Trường Kiếm", Count: 5, DiemCan: 5500, Loai: 12, Level: 1 }, { CodeName: "VK_CU_KHUYET_KIEM", TenHienThi: "Cự Khuyết Kiếm", Count: 5, DiemCan: 5500, Loai: 12, Level: 1 }, { CodeName: "VK_TUNG_DUONG_THIET_KIEM", TenHienThi: "Tung Dương Thiết Kiếm", Count: 5, DiemCan: 5500, Loai: 12, Level: 1 }, { CodeName: "VK_TIEU_LY_PHI_DAO", TenHienThi: "Tiểu Lý Phi Đao", Count: 5, DiemCan: 6e3, Loai: 12, Level: 1 }, { CodeName: "VK_DA_CAU_BONG", TenHienThi: "Đả Cẩu Bổng", Count: 5, DiemCan: 5500, Loai: 12, Level: 1 }, { CodeName: "AG_NHUYEN_VI_GIAP", TenHienThi: "Nhuyễn Vị Giáp", Count: 5, DiemCan: 5500, Loai: 12, Level: 1 }, { CodeName: "AG_TU_THIEN_GIANG_BAO", TenHienThi: "Tử Thiên Giáng Bào", Count: 5, DiemCan: 5500, Loai: 12, Level: 1 }, { CodeName: "AG_KIM_TI_BAO_GIAP", TenHienThi: "Kim Ti Bảo Giáp", Count: 5, DiemCan: 5500, Loai: 12, Level: 1 }, { CodeName: "AG_TU_HA_CAM_Y", TenHienThi: "Tử Hà Cẩm Y", Count: 5, DiemCan: 5500, Loai: 12, Level: 1 }, { CodeName: "AG_LE_SAT_CAM_Y", TenHienThi: "Lệ Sát Cẩm Y", Count: 5, DiemCan: 5500, Loai: 12, Level: 1 }, { CodeName: "AG_THUY_LINH_CAM_Y", TenHienThi: "Thủy Linh Cẩm Y", Count: 5, DiemCan: 5500, Loai: 12, Level: 1 }, { CodeName: "TS_CAU_HON_LINH", TenHienThi: "Câu Hồn Linh", Count: 5, DiemCan: 6500, Loai: 12, Level: 1 }, { CodeName: "TS_NGOC_HOA_HAM_SUONG", TenHienThi: "Ngọc Hoa Hàm Sương", Count: 5, DiemCan: 6500, Loai: 12, Level: 1 }, { CodeName: "TS_CUU_THIEN_HUYEN_GIOI", TenHienThi: "Cửu Thiên Huyền Giới", Count: 5, DiemCan: 6500, Loai: 12, Level: 1 }, { CodeName: "TS_PHA_THIEN_GIOI_CHI", TenHienThi: "Phá Thiên Giới Chỉ", Count: 5, DiemCan: 6500, Loai: 12, Level: 1 }, { CodeName: "TS_THIEN_KIEM_BAO_CHAU", TenHienThi: "Thiên Kiếm Bảo Châu", Count: 5, DiemCan: 6500, Loai: 12, Level: 1 }, { CodeName: "MU_PHI_THUY_KIM_PHUNG", TenHienThi: "Phỉ Thúy Kim Phụng", Count: 5, DiemCan: 7500, Loai: 12, Level: 1 }, { CodeName: "MU_PHI_LONG_DAU_HOAN", TenHienThi: "Phi Long Đầu Hoàn", Count: 5, DiemCan: 7500, Loai: 12, Level: 1 }, { CodeName: "MU_MAI_KHOI_HONG_TRAM", TenHienThi: "Mai Khôi Hồng Trâm", Count: 5, DiemCan: 7500, Loai: 12, Level: 1 }, { CodeName: "MU_LAM_LINH_TU_TRAM", TenHienThi: "Lam Linh Tú Trâm", Count: 5, DiemCan: 7500, Loai: 12, Level: 1 }, { CodeName: "MU_DOAN_THI_VUONG_MAO", TenHienThi: "Đoàn Thị Vương Mão", Count: 5, DiemCan: 7500, Loai: 12, Level: 1 }, { CodeName: "VC_CUU_AM_BACH_COT_TRAO", TenHienThi: "Cửu Âm Bạch Cốt Trảo", Count: 5, DiemCan: 1500, Loai: 11, Level: 5 }, { CodeName: "VC_LANH_NGAO_KIEM_TUYET", TenHienThi: "Lãnh Ngạo Kiếm Tuyết", Count: 5, DiemCan: 1500, Loai: 11, Level: 1 }, { CodeName: "VC_THAU_THIEN_HOAN_NHAT", TenHienThi: "Thâu Thiên Hoán Nhật", Count: 5, DiemCan: 1500, Loai: 11, Level: 1 }, { CodeName: "VC_THANH_MINH_TRAM", TenHienThi: "Thánh Minh Trảm", Count: 5, DiemCan: 1500, Loai: 11, Level: 1 }, { CodeName: "VC_TA_QUYEN_HUU_CHUONG", TenHienThi: "Không Minh Quyền", Count: 5, DiemCan: 2e3, Loai: 11, Level: 1 }, { CodeName: "VC_DAN_CHI_THAN_THONG", TenHienThi: "Đàn Chỉ Thần Thông", Count: 5, DiemCan: 2e3, Loai: 11, Level: 1 }, { CodeName: "VC_NHAT_KIEM_TAY_LAI", TenHienThi: "Nhất Kiếm Tây Lai", Count: 5, DiemCan: 2e3, Loai: 11, Level: 1 }, { CodeName: "VC_TIEU_LY_PHI_DAO", TenHienThi: "Tiểu Lý Phi Đao", Count: 5, DiemCan: 2e3, Loai: 11, Level: 1 }, { CodeName: "VC_THIEN_SON_CHIET_MAI_THU", TenHienThi: "Thiên Sơn Chiết Mai Thủ", Count: 5, DiemCan: 2e3, Loai: 11, Level: 1 }, { CodeName: "VC_AM_NHIEN_TIEU_HON_CHUONG", TenHienThi: "Ám Nhiên Tiêu Hồn Chưởng", Count: 5, DiemCan: 2e3, Loai: 11, Level: 1 }, { CodeName: "VC_CAU_HON_THAT_DOAT", TenHienThi: "Câu Hồn Thất Đoạt", Count: 5, DiemCan: 2e3, Loai: 11, Level: 1 }, { CodeName: "VC_DOAT_MENH_THAP_TAM_KIEM", TenHienThi: "Phá Khí Thức", Count: 5, DiemCan: 2e3, Loai: 11, Level: 1 }, { CodeName: "VC_THAI_CUC_THAN_CONG_B", TenHienThi: "Thái Cực Thần Công [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_BAC_MINH_THAN_CONG_B", TenHienThi: "Bắc Minh Thần Công [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_THIEN_TAM_CONG_B", TenHienThi: "Thiên Tàm Công [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_HON_NGUYEN_CONG_B", TenHienThi: "Hỗn Nguyên Công [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_NGOC_NU_TAM_KINH_B", TenHienThi: "Ngọc Nữ Tâm Kinh [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_CUU_AM_CHAN_KINH_B", TenHienThi: "Cửu Âm Chân Kinh [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_TU_LA_AM_SAT_CONG_B", TenHienThi: "Tu La Âm Sát Công [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_THIEN_HANH_KHI_CONG_B", TenHienThi: "Thiên Hành Khí Công [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_TIEU_VO_TUONG_CONG_B", TenHienThi: "Tiểu Vô Tướng Công [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_LUC_HOP_KINH_B", TenHienThi: "Lục Hợp Kinh [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_HUYET_MA_TAM_PHAP_B", TenHienThi: "Huyết Ma Tâm Pháp [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_THUAN_DUONG_VO_CUC_B", TenHienThi: "Thuần Dương Vô Cực [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_LANG_KHONG_DAP_HU_B", TenHienThi: "Lăng Không Đạp Hư [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_THIEN_CAN_TRUY_B", TenHienThi: "Thiên Cân Trụy [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_DAP_TUYET_LUU_HUONG_B", TenHienThi: "Đạp Tuyết Lưu Hương [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_THIEN_MA_HANH_KHONG_B", TenHienThi: "Thiên Mã Hành Không [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_THE_VAN_TUNG_B", TenHienThi: "Thế Vân Tung [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_BAT_BO_DANG_KHONG_B", TenHienThi: "Bát Bộ Đăng Không [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_LUU_QUANG_CHUYEN_THE_B", TenHienThi: "Lưu Quang Chuyển Thệ [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_BO_PHONG_TROC_ANH_B", TenHienThi: "Bộ Phong Tróc Ảnh [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_DI_BO_HOAN_HINH_B", TenHienThi: "Di Bộ Hoán Hình [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_LAM_TUOC_VI_B", TenHienThi: "Lãm Tước Vĩ [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_TRUC_DIEN_TRUY_PHONG_B", TenHienThi: "Trục Điện Truy Phong [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "VC_PHONG_SUONG_TUYET_ANH_B", TenHienThi: "Phong Sương Tuyết Ảnh [Hạ]", Count: 5, DiemCan: 5500, Loai: 11, Level: 1 }, { CodeName: "NV_PHONG_THANH_DUONG", TenHienThi: "Phong Thanh Dương", Count: 5, DiemCan: 4550, Loai: 5, Level: 1 }, { CodeName: "NV_DOC_CO_CAU_BAI", TenHienThi: "Độc Cô Cầu Bại", Count: 5, DiemCan: 4550, Loai: 5, Level: 1 }, { CodeName: "NV_TRUONG_TAM_PHONG", TenHienThi: "Trương Tam Phong", Count: 5, DiemCan: 4550, Loai: 5, Level: 1 }, { CodeName: "NV_VUONG_TRUNG_DUONG", TenHienThi: "Vương Trùng Dương", Count: 5, DiemCan: 4550, Loai: 5, Level: 1 }, { CodeName: "NV_DONG_PHUONG_BAT_BAI", TenHienThi: "Đông Phương Bất Bại", Count: 5, DiemCan: 4550, Loai: 5, Level: 1 }, { CodeName: "NV_DIEP_CO_THANH", TenHienThi: "Diệp Cô Thành", Count: 5, DiemCan: 4550, Loai: 5, Level: 1 }, { CodeName: "NV_TAO_DIA_TANG", TenHienThi: "Tảo Địa Tăng", Count: 5, DiemCan: 4550, Loai: 5, Level: 1 }, { CodeName: "NV_BACH_PHAT_MA_NU", TenHienThi: "Bạch Phát Ma Nữ", Count: 5, DiemCan: 4550, Loai: 5, Level: 1 }, { CodeName: "NV_LY_TAM_HOAN", TenHienThi: "Lý Tầm Hoan", Count: 5, DiemCan: 4200, Loai: 5, Level: 1 }, { CodeName: "NV_QUACH_TUONG", TenHienThi: "Quách Tương", Count: 5, DiemCan: 4200, Loai: 5, Level: 1 }, { CodeName: "NV_TAY_MON_XUY_TUYET", TenHienThi: "Tây Môn Xuy Tuyết", Count: 5, DiemCan: 4200, Loai: 5, Level: 1 }, { CodeName: "NV_QUACH_TINH", TenHienThi: "Quách Tĩnh", Count: 5, DiemCan: 4200, Loai: 5, Level: 1 }, { CodeName: "NV_TIEU_PHONG", TenHienThi: "Tiêu Phong", Count: 5, DiemCan: 4200, Loai: 5, Level: 1 }, { CodeName: "NV_LENH_HO_XUNG", TenHienThi: "Lệnh Hồ Xung", Count: 5, DiemCan: 4200, Loai: 5, Level: 1 }, { CodeName: "NV_DOAN_DU", TenHienThi: "Đoàn Dự", Count: 5, DiemCan: 4200, Loai: 5, Level: 1 }, { CodeName: "NV_DUONG_QUA", TenHienThi: "Dương Quá", Count: 5, DiemCan: 4200, Loai: 5, Level: 1 }, { CodeName: "NV_LAM_TRIEU_ANH", TenHienThi: "Lâm Triều Anh", Count: 5, DiemCan: 4200, Loai: 5, Level: 1 }, { CodeName: "NV_TRUONG_VO_KY", TenHienThi: "Trương Vô Kỵ", Count: 5, DiemCan: 4200, Loai: 5, Level: 1 }, { CodeName: "NV_CHU_BA_THONG", TenHienThi: "Chu Bá Thông", Count: 5, DiemCan: 4200, Loai: 5, Level: 1 }, { CodeName: "NV_TIEU_LONG_NU", TenHienThi: "Tiểu Long Nữ", Count: 5, DiemCan: 4200, Loai: 5, Level: 1 }, { CodeName: "NV_HOANG_DUNG", TenHienThi: "Hoàng Dung", Count: 5, DiemCan: 4200, Loai: 5, Level: 1 }, { CodeName: "NV_VUONG_NGU_YEN", TenHienThi: "Vương Ngữ Yên", Count: 5, DiemCan: 4200, Loai: 5, Level: 1 }, { CodeName: "NV_HOANG_SAM_NU_TU", TenHienThi: "Hoàng Sam Nữ Tử", Count: 5, DiemCan: 4200, Loai: 5, Level: 1 }, { CodeName: "NV_VO_NHAI_TU", TenHienThi: "Vô Nhai Tử", Count: 5, DiemCan: 4200, Loai: 5, Level: 1 }, { CodeName: "NV_DIET_TUYET_SU_THAI", TenHienThi: "Diệt Tuyệt Sư Thái", Count: 5, DiemCan: 4200, Loai: 5, Level: 1 }, { CodeName: "VP_GA_QUAY", TenHienThi: "Gà Quay", Count: 1, DiemCan: 80, Loai: 4, Level: 1 }, { CodeName: "VP_BOI_DUONG_DAN", TenHienThi: "Bồi Dưỡng Đan", Count: 100, DiemCan: 150, Loai: 4, Level: 1 }, { CodeName: "VP_LUAN_KIEM_LENH", TenHienThi: "Luận Kiếm Lệnh", Count: 1, DiemCan: 50, Loai: 4, Level: 1 }, { CodeName: "", TenHienThi: "Bạc", Count: 1e6, DiemCan: 30, Loai: 0, Level: 1 }, { CodeName: "VP_RUONGTHAN_BOSUNG10", TenHienThi: "Bảo Rương Ất", Count: 1, DiemCan: 200, Loai: 4, Level: 1 }];
    }
  });

  // them.js
  var require_them = __commonJS({
    "them.js"(exports, module) {
      var SM = require_bang_sonmon();
      var CH = require_bang_cuahang();
      module.exports = ({ send, H }) => {
        const c = new Proxy({}, { get: (_, k) => globalThis.__moc.nd[k] }), db = new Proxy({}, { get: (_, k) => c.db[k] }), now = () => require_gio_ket().gio(db.user), ngay = () => require_ngay_luot()(db.user), G = () => db.user.Gamer;
        const rnd = (n) => Math.floor(Math.random() * n), chon = (a) => a[rnd(a.length)], loi = (s) => {
          throw { loi: s };
        };
        const mo = (k) => {
          const P = globalThis.PB;
          return !P || !P.mo || (P.moSom || []).includes(k) || !!(P.cua(k) && P.mo(k));
        };
        const can = (k, ten2) => {
          if (!mo(k)) loi(ten2 + " chưa mở");
        }, coDoi = () => {
          if (c.doiTrong()) loi("Hãy xếp ít nhất một đệ tử ra trận");
        };
        const phat = (L) => L.filter((x) => x[1] > 0).map(([k, n, lv]) => c.phatThuong(k, n, lv || 1)).filter(Boolean);
        const R = {}, lenh = (ten2, f) => {
          R["Request" + ten2] = (ws, d) => {
            let b;
            try {
              b = { ErrorCode: 0, ErrorMessage: null, ...f(d || {}) };
              db.save();
            } catch (e) {
              if (!e || !e.loi) throw e;
              b = { ErrorCode: 1, ErrorMessage: e.loi };
            }
            send(ws, "Notify" + ten2, b);
          };
        };
        if (H) for (const [k, ten2, L] of [["kyNgo", "Kỳ ngộ", ["CaoNhan", "BanDo", "ThuongNhan", "BangHuu"]], ["thamBai", "Tham bái kiếm thần", ["KyNgoThamBai"]], ["huaNguyen", "Hứa nguyện", ["HuaNguyen"]]])
          for (const l of L) {
            const h = H["Request" + l];
            if (h) H["Request" + l] = (ws, d) => mo(k) ? h(ws, d) : send(ws, "Notify" + l, { ErrorCode: 1, ErrorMessage: ten2 + " chưa mở" });
          }
        if (H) for (const k of Object.keys(H)) {
          const n = k.slice(7), q = /NienThu/.test(n) ? ["nienThu", "Niên Thú"] : /BangChien/.test(n) ? ["bangChien", "Bang chiến"] : /LienMinh|LuaTrai|^NangCapCongTrinh$|^DoiTenBang$|^Doi(Pho)?MinhChu$/.test(n) ? ["bangHoi", "Bang hội"] : null;
          if (!q) continue;
          const h = H[k];
          H[k] = (ws, d) => mo(q[0]) ? h(ws, d) : send(ws, "Notify" + n, { ErrorCode: 1, ErrorMessage: q[1] + " chưa mở" });
        }
        lenh("BangHoiInfo", () => {
          can("bangHoi", "Bang hội");
          const lm = c.lmRec(), u = db.user, g = G(), cn = u.LienMinhCaNhan, sv = u.LMsv;
          if (!lm) return { Bang: null, GiaLap: 500 };
          const q = c.cfgDTLM(), tk = lm.TangKiemCacLevel | 0, Lu = c.lmLua(), N = c.lmNgayLua(), chay = !!c.lmActive(lm), CT = [["TuNghiaDuong", "TuNghiaLevel", "Tụ Nghĩa Đường"], ["ThienHaLau", "ThienHaLauLevel", "Thiên Hạ Lâu"], ["TangKiemCac", "TangKiemCacLevel", "Tàng Kiếm Các"]];
          return {
            Bang: lm,
            LaBangChu: lm.MinhChuID === g.ID,
            CoQuyen: !!c.lmQuyen(),
            SoNguoiToiDa: c.lmCapTV(lm),
            CongHien: cn.CongHien,
            TichLuy: cn.CongHienLienMinh,
            HuongMienPhi: !!cn.FreeCongHien,
            NhiemVu: cn.NhiemVuList.map((x) => ({ No: x.NhiemVuNo, Mota: x.ClientDesc, Dem: x.Count, Can: x.YeuCau, DaNhan: !x.Active, NhanDuoc: x.Active && x.Count >= x.YeuCau, CongHien: x.CongHienValue, Bac: g.Level * c.LM_NV_BAC })),
            CongTrinh: CT.map(([k, f, Ten], Type) => {
              const v = c.cfgCTLM()[k], Cap = lm[f] | 0, Gia = v.CongHien[Cap + 1] || 0;
              return { Type, Ten, Cap, GiaNang: Gia, GiaTri: v.Value[Cap], GiaTriSau: v.Value[Cap + 1] || "", NangDuoc: !!Gia && !!c.lmQuyen() && lm.DiemCongHien >= Gia };
            }),
            QuaDoi: Object.keys(q).filter((k) => c.lmDoiMo(q[k])).map((k) => {
              const x = q[k], het = !!(x.DuyNhat && sv.dtMot[k]) || !!(x.SoLanTrongNgay && (sv.dt[k] || 0) >= x.SoLanTrongNgay);
              return { Ma: k, CodeName: x.CodeName, SoLuong: x.SoLuong, CongHien: x.CongHien, CanTangKiem: x.TangKiemCacRequired | 0, MotLan: !!x.DuyNhat, MoiNgay: x.SoLanTrongNgay | 0, DaHet: het, DoiDuoc: !het && tk >= (x.TangKiemCacRequired | 0) && cn.CongHien >= x.CongHien };
            }),
            Lua: { DangChay: chay, ConGiay: chay ? Math.max(0, Math.ceil((Date.parse(lm.DotLuaTraiTime + "Z") + 6e5 - Date.now()) / 1e3)) : 0, DaDotHomNay: !!N.dot, DotDuoc: !!c.lmQuyen() && !chay && !N.dot, ThamGia: Lu.ThamGia, HeSo: Lu.HeSoExp, ConNhip: Math.max(0, c.LM_LUA_NHIP() - N.nhip), GiaThoiBac: Lu.CostThoiLuaBac, GiaThoiVang: Lu.CostThoiLuaVang, GioDot: c.lmQuyen() ? "" : "20:00" },
            NhatKy: (u.LienMinhActivities || {}).Contents || []
          };
        });
        const HO = ["Lý", "Trương", "Vương", "Lệnh Hồ", "Đoàn", "Tiêu", "Mộ Dung", "Âu Dương", "Hoàng", "Triệu", "Độc Cô", "Nam Cung", "Trần", "Lâm", "Tạ", "Bạch"];
        const TEN = ["Vô Kỵ", "Phong", "Thiên Hành", "Tiểu Long", "Như Tuyết", "Vân Phi", "Kiếm Sầu", "Hạo Nhiên", "Nguyệt Nhi", "Trường Không", "Lăng Sương", "Bất Phàm", "Tịch Dao", "Minh Viễn", "Cuồng Đao", "Thanh Ca", "Ngạo Thiên", "Tử Yên"];
        const SO = 60, MUL = (i) => 1.15 - i * 8e-3, tenBot = (r) => {
          const x = r * 7919 + 13;
          return HO[x % HO.length] + " " + TEN[Math.floor(x / HO.length) % TEN.length];
        };
        const ten = (i) => i === 0 ? G().DisplayName : tenBot(i), VONG = ["Vòng 16", "Tứ kết", "Bán kết", "Chung kết"], HANG = ["", "Minh Chủ", "Kim Cương", "Vàng", "Bạc", "Đồng"];
        const CUOC = 1e5, AN_MAX = 8e5, KC_MAX = 10, LD_VONG = 7, MANG = 5, TH_GOC = 0.3, TH_DAU = 1.11, TH_SAU = 1.025;
        function rec() {
          const s = db.user.GHsv || (db.user.GHsv = { ngay: "", tang: {}, cup: null, ld: null, ldN: 0, hang: 5, thap: { tang: 1, mang: MANG }, kc: 0, kcT: [] }), n = ngay();
          if (s.ngay !== n) {
            s.ngay = n;
            s.kc = 0;
            s.kcT = [];
            s.ldN = 0;
            s.thap.mang = MANG;
            {
              const u = s.cup;
              s.hoan = u && u.cuoc && !u.xong && u.ds.includes(u.cuoc) ? n : "";
              if (s.hoan) G().Bac += CUOC;
            }
            s.cup = null;
            for (let i = 1; i <= SO; i++) s.tang[i] = (s.tang[i] || Math.max(1, Math.round((SO - i) * 1.5))) + rnd(3);
          }
          return s;
        }
        function danh(i, mul) {
          coDoi();
          const r = c.lkDanh({ ...c.lkBot(i), name: ten(i) }, mul);
          return { thang: r.win === 1, tran: r.replay };
        }
        const TH_HE = (f) => TH_GOC * TH_DAU ** (Math.min(f, 20) - 1) * TH_SAU ** Math.max(0, f - 20), TH_NGUOI = (f) => Math.min(6, 1 + Math.floor((f - 1) / 3)), thMoc = (f) => Math.min(f, 5);
        function danhThap(f, i) {
          coDoi();
          const m = TH_HE(f), lv = Math.min(10, 1 + Math.floor(f / 5)), dich = c.lkBot(5e3 + (f * 31 + Math.floor(now() / 864e5) * 7 + rec().thap.mang) % 4900).nv.slice(0, TH_NGUOI(f)).map((n, k) => {
            const v = c.cfgNV(n), x = { ...v, HID: 101 + k, Name: n, Costume: n, SkillGoc: v.VoCongMacDinhStr, SkillGocLevel: lv, PosX: Math.floor(k / 3), PosY: 1 + k % 3 };
            for (const q of ["Menh", "Ngoai", "ThanPhap", "Noi"]) x[q] = v[q] * m;
            return x;
          });
          const r = require_battle().simulate(c.doiMinh(), dich, { name1: G().DisplayName, name2: ten(i), khiThe1: G().KhiThe });
          return { thang: r.win === 1, tran: r.replay };
        }
        const P8 = (a, b) => MUL(a) ** 8 / (MUL(a) ** 8 + MUL(b) ** 8), may = (a, b) => Math.random() < P8(a, b) ? a : b;
        function xacSuat(ds) {
          let L = ds.map((i) => /* @__PURE__ */ new Map([[i, 1]]));
          while (L.length > 1) {
            const T = [];
            for (let x = 0; x < L.length; x += 2) {
              const m = /* @__PURE__ */ new Map();
              for (const [A, B] of [[L[x], L[x + 1]], [L[x + 1], L[x]]]) for (const [a, p] of A) {
                let w = 0;
                for (const [b, q] of B) w += q * (a === 0 ? 0 : b === 0 ? 1 : P8(a, b));
                m.set(a, p * w);
              }
              T.push(m);
            }
            L = T;
          }
          return L[0];
        }
        function cup(s) {
          if (!s.cup) {
            const ds = [0];
            while (ds.length < 16) {
              const i = 1 + rnd(SO);
              if (!ds.includes(i)) ds.push(i);
            }
            for (let i = 15; i > 0; i--) {
              const j = rnd(i + 1);
              [ds[i], ds[j]] = [ds[j], ds[i]];
            }
            const p = xacSuat(ds);
            s.cup = { vong: 0, ds, xong: false, vd: null, cuoc: null, an: Object.fromEntries(ds.filter((i) => i).map((i) => [i, Math.min(AN_MAX, Math.floor(CUOC * 0.9 / p.get(i) / 1e3) * 1e3)])) };
          }
          return s.cup;
        }
        function lienDau(s) {
          if (!s.ld) {
            const goc = (s.hang - 1) * 10, ds = [0];
            while (ds.length < 8) {
              const i = Math.min(SO, goc + 1 + rnd(16));
              if (!ds.includes(i)) ds.push(i);
            }
            s.ld = { vong: 0, ds, diem: Object.fromEntries(ds.map((i) => [i, 0])) };
          }
          return s.ld;
        }
        const ngMay = (i) => ({ ID: i, Ten: ten(i), Toi: i === 0, May: i !== 0, Cap: i ? c.lkBot(i).level : G().Level, Nv: i ? c.lkBot(i).nv[0] : (c.doiMinh()[0] || {}).Name || "" });
        const kcThuong = (i) => i <= 20 ? 3e4 : i <= 40 ? 2e4 : 1e4;
        const thapTT = (s) => {
          const f = s.thap.tang, bxh = Object.entries(s.tang).map(([i, t]) => ({ ...ngMay(+i), Tang: t })).concat({ ...ngMay(0), Tang: f - 1 }).sort((a, b) => b.Tang - a.Tang);
          return { Tang: f, Mang: s.thap.mang, MangToiDa: MANG, ThuongBac: 2e4 + thMoc(f) * 5e3, ThuongVang: f % 5 ? 0 : thMoc(f) * 10, Top: bxh.slice(0, 10), ViTri: bxh.findIndex((x) => x.Toi) + 1 };
        };
        const cupTT = (s) => {
          const u = cup(s);
          return { Vong: u.vong, TenVong: VONG[u.vong] || "", Xong: u.xong, VoDich: u.vd === null ? null : ngMay(u.vd), CuocID: u.cuoc, GiaCuoc: CUOC, HoanCuoc: s.hoan === s.ngay ? CUOC : 0, CuocDuoc: !u.vong && !u.xong && !u.cuoc, ConLai: u.ds.includes(0), Ds: u.ds.map((i) => ({ ...ngMay(i), An: u.an[i] || 0 })) };
        };
        const ldTT = (s) => {
          const l = lienDau(s);
          return { Hang: s.hang, TenHang: HANG[s.hang], Vong: l.vong, SoVong: LD_VONG, ConLuot: LD_VONG - s.ldN, Bang: l.ds.map((i) => ({ ...ngMay(i), Diem: l.diem[i] })).sort((a, b) => b.Diem - a.Diem) };
        };
        const ctTT = (s) => ({ ConLuot: KC_MAX - s.kc, Ds: Array.from({ length: SO }, (_, k) => ({ ...ngMay(k + 1), DaThang: s.kcT.includes(k + 1), Thuong: kcThuong(k + 1) })) });
        lenh("ThiLuyenThapInfo", () => {
          can("thiLuyenThap", "Thí Luyện Tháp");
          return thapTT(rec());
        });
        lenh("DanhThiLuyenThap", () => {
          can("thiLuyenThap", "Thí Luyện Tháp");
          const s = rec(), t = s.thap;
          if (t.mang < 1) loi("Hết mạng hôm nay, mai quay lại");
          const f = t.tang, k = danhThap(f, 1 + f * 13 % SO), qua = [];
          if (k.thang) {
            t.tang += 1;
            qua.push(["BAC", 2e4 + thMoc(f) * 5e3]);
            if (f % 5 === 0) qua.push(["VANG", thMoc(f) * 10]);
          } else t.mang -= 1;
          return { Battle: k.tran, Thang: k.thang, PhanThuongList: phat(qua), Info: thapTT(s) };
        });
        lenh("CaoThuInfo", () => {
          can("caoThu", "Khiêu chiến cao thủ");
          return ctTT(rec());
        });
        lenh("KhieuChienCaoThu", (d) => {
          can("caoThu", "Khiêu chiến cao thủ");
          const s = rec(), i = d.ID | 0;
          if (!(i >= 1 && i <= SO)) loi("Không tìm thấy cao thủ này");
          if (s.kc >= KC_MAX) loi("Hết lượt khiêu chiến hôm nay");
          if (s.kcT.includes(i)) loi("Hôm nay đã thắng người này, chọn người khác");
          const k = danh(i, MUL(i));
          s.kc += 1;
          if (k.thang) s.kcT.push(i);
          return { Battle: k.tran, Thang: k.thang, PhanThuongList: phat(k.thang ? [["BAC", kcThuong(i)]] : []), Info: ctTT(s) };
        });
        lenh("LienDauInfo", () => {
          can("lienDau", "Liên Đấu");
          return ldTT(rec());
        });
        lenh("DanhLienDau", () => {
          can("lienDau", "Liên Đấu");
          const s = rec();
          if (s.ldN >= LD_VONG) loi("Hôm nay đã đấu đủ " + LD_VONG + " vòng, mai quay lại");
          coDoi();
          const l = lienDau(s), v = l.ds, x = [v[0], ...v.slice(1).map((_, i) => v[1 + (i + l.vong) % 7])], qua = [];
          let k = null, dich = 0, HetMua = null;
          for (let i = 0; i < 4; i++) {
            const a = x[i], b = x[7 - i];
            if (a === 0 || b === 0) {
              dich = a || b;
              k = danh(dich, MUL(dich));
              l.diem[k.thang ? 0 : dich] += 3;
              if (k.thang) qua.push(["BAC", 3e4]);
            } else l.diem[may(a, b)] += 3;
          }
          l.vong += 1;
          s.ldN += 1;
          if (l.vong >= 7) {
            const h = l.ds.slice().sort((a, b) => l.diem[b] - l.diem[a] || (a === 0 ? -1 : b === 0 ? 1 : 0)).indexOf(0) + 1, cu = s.hang;
            if (h <= 3) qua.push(["VANG", [60, 40, 20][h - 1]]);
            if (h <= 2 && s.hang > 1) s.hang -= 1;
            else if (h >= 7 && s.hang < 5) s.hang += 1;
            HetMua = { ThuHang: h, HangCu: HANG[cu], HangMoi: HANG[s.hang], Doi: Math.sign(cu - s.hang) };
            s.ld = null;
          }
          return { Battle: k.tran, Thang: k.thang, DoiThu: ngMay(dich), HetMua, PhanThuongList: phat(qua), Info: ldTT(s) };
        });
        lenh("SieuCupBangInfo", () => {
          can("sieuCup", "Siêu Cúp");
          return cupTT(rec());
        });
        lenh("CuocSieuCupBang", (d) => {
          can("sieuCup", "Siêu Cúp");
          const s = rec(), u = cup(s), i = d.ID | 0;
          if (u.vong || u.xong || u.cuoc) loi("Chỉ đặt cược một lần, trước vòng đầu");
          if (i === 0) loi("Không được cược cho chính mình");
          if (!u.ds.includes(i)) loi("Người này không dự giải");
          if (G().Bac < CUOC) loi("Cần 100.000 bạc");
          G().Bac -= CUOC;
          u.cuoc = i;
          return { Info: cupTT(s) };
        });
        lenh("DanhSieuCupBang", () => {
          can("sieuCup", "Siêu Cúp");
          const s = rec(), u = cup(s);
          if (u.xong) loi("Giải hôm nay đã kết thúc, mai quay lại");
          const toi = u.ds.indexOf(0), dich = toi >= 0 ? u.ds[toi ^ 1] : 0, k = dich ? danh(dich, MUL(dich)) : null, tiep = [], qua = [];
          let TrungCuoc = false;
          for (let x = 0; x < u.ds.length; x += 2) {
            const a = u.ds[x], b = u.ds[x + 1];
            tiep.push(a === 0 || b === 0 ? k.thang ? 0 : dich : may(a, b));
          }
          if (k && k.thang) qua.push(["BAC", 5e4 * (u.vong + 1)]);
          u.ds = tiep;
          u.vong += 1;
          if (tiep.length === 1) {
            u.xong = true;
            u.vd = tiep[0];
            if (u.vd === 0) qua.push(["VANG", 100], ["VP_HOP_VANG", 1]);
            if (u.cuoc && u.cuoc === u.vd) {
              TrungCuoc = true;
              qua.push(["BAC", u.an[u.cuoc]]);
            }
          }
          return { Battle: k && k.tran, Thang: k ? k.thang : null, DoiThu: dich ? ngMay(dich) : null, TrungCuoc, PhanThuongList: phat(qua), Info: cupTT(s) };
        });
        const LOAI = ["CHINH_SANH", "TIEN_TRANG", "XUONG_GO", "XUONG_DA", "NHA_BEP", "VUON_THUOC"], SP = { TIEN_TRANG: "BAC", XUONG_GO: "VP_GO", XUONG_DA: "VP_DA", NHA_BEP: "THE_LUC", VUON_THUOC: "VP_NGUYEN_KHI_DAN" };
        const SM_CAP = 35, SM_BAC = 0.02, SM_GIA = 0.1, SM_LUOT = 5, TL_MAX = 100, smHe = (k) => k === "TIEN_TRANG" ? SM_BAC : 1, smDong = (k, lv) => SM[k].L[lv - 1];
        globalThis.__smGiay = (k, lv) => (smDong(k, lv) || [0, 0, 0])[2];
        function smTinh(x, den) {
          const b = x.Cap && SP[x.Ma] && smDong(x.Ma, x.Cap);
          if (b) x.Co = Math.min(b[1] * smHe(x.Ma), x.Co + b[0] * smHe(x.Ma) * Math.max(0, den - x.Luc) / 864e5);
          x.Luc = Math.max(x.Luc, den);
        }
        function smRec() {
          const u = db.user, t = now(), s = u.SMsv2 || (u.SMsv2 = { lap: t, ngay: "", luot: 0, diem: 0, bi: [], L: LOAI.map((Ma, i) => ({ Ma, Cap: i ? 0 : 1, Co: 0, Luc: t, Xong: 0 })) });
          if (s.ngay !== ngay()) {
            s.ngay = ngay();
            s.luot = 0;
            s.bi = [];
          }
          for (const x of s.L) {
            if (x.Xong && t >= x.Xong) {
              smTinh(x, x.Xong);
              x.Cap += 1;
              x.Xong = 0;
              s.diem += smDong(x.Ma, x.Cap)[3];
            }
            smTinh(x, t);
          }
          return s;
        }
        const smKhoa = () => {
          can("sonMon", "Sơn Môn");
          if (G().Level < SM_CAP) loi("Môn phái cần cấp " + SM_CAP + " để lập Sơn Môn");
        };
        const smNhanh = (x) => Math.max(1, Math.ceil((x.Xong - now()) / 3e5)), smGia = (Ma, lv) => {
          const b = smDong(Ma, lv);
          return b && { Go: b[4], Da: b[5], Bac: b[6] * SM_GIA, Giay: b[2] };
        };
        const smTT = (s) => {
          const kho = smDong("CHINH_SANH", s.L[0].Cap)[1];
          return {
            Diem: s.diem,
            ConLuot: SM_LUOT - s.luot,
            Kho: kho,
            Go: c.soVP("VatPhamTieuThuList", "VP_GO"),
            Da: c.soVP("VatPhamTieuThuList", "VP_DA"),
            CongTrinh: s.L.map((x) => {
              const b = x.Cap ? smDong(x.Ma, x.Cap) : null, sau = smDong(x.Ma, x.Cap + 1), k = smHe(x.Ma);
              return { Ma: x.Ma, Ten: SM[x.Ma].ten, Cap: x.Cap, SanPham: SP[x.Ma] || null, MoiNgay: b ? b[0] * k : 0, SucChua: b ? b[1] * k : 0, DangCo: Math.floor(x.Co), GiaNang: smGia(x.Ma, x.Cap + 1), MoiNgaySau: sau ? sau[0] * k : 0, DangXay: !!x.Xong, ConGiay: x.Xong ? Math.ceil((x.Xong - now()) / 1e3) : 0, GiaXayNhanh: x.Xong ? smNhanh(x) : 0, NangDuoc: !!sau && !x.Xong && (x.Ma === "CHINH_SANH" || x.Cap < s.L[0].Cap) };
            })
          };
        };
        const smTim = (s, d) => s.L.find((x) => x.Ma === d.Ma) || loi("Không có công trình này");
        lenh("SonMonInfo", () => {
          smKhoa();
          return smTT(smRec());
        });
        lenh("NangSonMon", (d) => {
          smKhoa();
          const s = smRec(), x = smTim(s, d), g = smGia(x.Ma, x.Cap + 1);
          if (!g) loi("Công trình đã đạt cấp tối đa");
          if (x.Xong) loi("Công trình đang xây");
          if (x.Ma !== "CHINH_SANH" && x.Cap >= s.L[0].Cap) loi("Hãy nâng cấp Chính Sảnh trước");
          const thieu = [["bạc", g.Bac, G().Bac], ["gỗ", g.Go, c.soVP("VatPhamTieuThuList", "VP_GO")], ["đá", g.Da, c.soVP("VatPhamTieuThuList", "VP_DA")]].find((v) => v[2] < v[1]);
          if (thieu) loi("Không đủ " + thieu[0] + ", cần " + thieu[1].toLocaleString("vi-VN"));
          G().Bac -= g.Bac;
          if (g.Go) c.truVP("VatPhamTieuThuList", "VP_GO", g.Go);
          if (g.Da) c.truVP("VatPhamTieuThuList", "VP_DA", g.Da);
          x.Xong = now() + g.Giay * 1e3;
          return { Info: smTT(s) };
        });
        lenh("XayNhanhSonMon", (d) => {
          smKhoa();
          const s = smRec(), x = smTim(s, d);
          if (!x.Xong) loi("Công trình không đang xây");
          const v = smNhanh(x);
          if (G().Vang < v) loi("Không đủ " + v + " vàng");
          G().Vang -= v;
          x.Xong = now();
          return { TonVang: v, Info: smTT(smRec()) };
        });
        function smThu(s, x) {
          const k = SP[x.Ma];
          let n = Math.floor(x.Co);
          if (!k || n < 1) return null;
          if (k === "THE_LUC") {
            const t = db.user.GiaTriThoiGian;
            n = Math.min(n, Math.max(0, TL_MAX - t.TheLuc));
            if (n < 1) return null;
            t.TheLuc += n;
            x.Co -= n;
            return { Name: "THE_LUC", Count: n, Level: 1, Loai: -1, ID: 0 };
          }
          if (k === "VP_GO" || k === "VP_DA") n = Math.min(n, smDong("CHINH_SANH", s.L[0].Cap)[1] - c.soVP("VatPhamTieuThuList", k));
          if (n < 1) return null;
          x.Co -= n;
          return c.phatThuong(k, n);
        }
        lenh("ThuSonMon", (d) => {
          smKhoa();
          const s = smRec(), L = (d.Ma ? [smTim(s, d)] : s.L).map((x) => smThu(s, x)).filter(Boolean);
          if (!L.length) loi("Chưa có gì để thu, hoặc kho và thể lực đã đầy");
          return { PhanThuongList: L, Info: smTT(s) };
        });
        const smTen = (() => {
          const da = new Set(Array.from({ length: SO }, (_, k) => tenBot(k + 1))), L = [];
          for (let i = 1; L.length < 30; i++) {
            const t = HO[i * 7 % HO.length] + " " + TEN[i * 5 % TEN.length];
            if (!da.has(t)) {
              da.add(t);
              L.push(t);
            }
          }
          return L;
        })();
        const SMB = 30, smMay = (i) => ({ ...c.lkBot(i * 300), name: smTen[i - 1] }), smBot = (i) => {
          const b = smMay(i);
          return { ID: i, Ten: b.name, May: true, Cap: b.level, Nv: b.nv[0], CapSonMon: smCapMay(i), ThuongBac: smThuong(i) };
        };
        const smCapMay = (i) => 1 + i % 8, smThuong = (i) => 2e4 + 5e3 * (smCapMay(i) - 1), SM_DE = 1.2, SM_BUOC = 0.5;
        function smDich(i) {
          const b = smMay(i), m = SM_DE + SM_BUOC * (smCapMay(i) - 1);
          return c.lkBot(5e3 + (i * 37 + Math.floor(now() / 864e5) * 11) % 4900).nv.map((n, k) => {
            const v = c.cfgNV(n), x = { ...v, HID: 101 + k, Name: n, Costume: n, Level: b.level, SkillGoc: v.VoCongMacDinhStr, SkillGocLevel: Math.min(10, 1 + Math.floor(b.level / 8)), PosX: Math.floor(k / 3), PosY: 1 + k % 3 };
            for (const q of ["Menh", "Ngoai", "ThanPhap", "Noi"]) x[q] = (v[q] + (v[q + "TT"] || 0) * (b.level - 1)) * m;
            return x;
          });
        }
        lenh("DoThamSonMon", () => {
          smKhoa();
          const s = smRec(), L = [];
          while (L.length < 3) {
            const i = 1 + rnd(SMB);
            if (!L.includes(i) && !s.bi.includes(i)) L.push(i);
          }
          return { Ds: L.map(smBot), ConLuot: SM_LUOT - s.luot };
        });
        lenh("TapKichSonMon", (d) => {
          smKhoa();
          coDoi();
          const s = smRec(), i = d.ID | 0;
          if (!(i >= 1 && i <= SMB)) loi("Hãy do thám một sơn môn trước");
          if (s.luot >= SM_LUOT) loi("Hôm nay đã hết lượt tập kích");
          if (s.bi.includes(i)) loi("Hôm nay đã tập kích sơn môn này");
          const r = require_battle().simulate(c.doiMinh(), smDich(i), { name1: G().DisplayName, name2: smMay(i).name, khiThe1: G().KhiThe }), thang = r.win === 1;
          s.luot += 1;
          s.bi.push(i);
          if (thang) s.diem += 10;
          return { Battle: r.replay, Thang: thang, PhanThuongList: phat(thang ? [["BAC", smThuong(i)], ...["VP_GO", "VP_DA"].map((k) => [k, Math.min(30, Math.max(0, smDong("CHINH_SANH", s.L[0].Cap)[1] - c.soVP("VatPhamTieuThuList", k)))])] : []), Info: smTT(s) };
        });
        const SM_NHIP = [[0, 0], [1, 5], [2, 25], [4, 140], [7, 1085], [14, 6410], [30, 17650], [60, 31700], [120, 67250]], SM_TOC = [1.15, 1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3];
        const smDiemMay = (ng) => {
          const i = SM_NHIP.findIndex((x) => x[0] > ng);
          if (i < 0) return 67250;
          const [a, u] = SM_NHIP[i - 1], [b, v] = SM_NHIP[i];
          return Math.round(u + (v - u) * (ng - a) / (b - a));
        };
        lenh("TopSonMon", () => {
          smKhoa();
          const s = smRec(), ng = Math.max(0, now() - (s.lap || now())) / 864e5;
          return { Top: Array.from({ length: 9 }, (_, k) => ({ ...smBot(k + 1), Diem: smDiemMay(ng * SM_TOC[k]) })).concat({ ID: 0, Ten: G().DisplayName, Toi: true, May: false, Cap: G().Level, Nv: (c.doiMinh()[0] || {}).Name || "", Diem: s.diem }).sort((a, b) => b.Diem - a.Diem) };
        });
        const giuCap = (kho) => Math.max(1, Math.min(200, G().Level + Math.round((kho - 4.5) * 1.5)));
        const giuNv = (hat) => c.lkBot(5e3 + (hat * 37 + Math.floor(now() / 864e5) * 11) % 4900).nv;
        const giuTT = (n, kho, hat) => ({ Ten: smTen[n - 1], May: true, Cap: giuCap(kho), DoKho: kho, Nv: giuNv(hat)[0] });
        function giuDanh(n, kho, hat) {
          const lv = giuCap(kho), m = 1.2 + 0.5 * (kho - 1), doi = giuNv(hat).map((q, k) => {
            const v = c.cfgNV(q), x = { ...v, HID: 101 + k, Name: q, Costume: q, Level: lv, SkillGoc: v.VoCongMacDinhStr, SkillGocLevel: Math.min(10, 1 + Math.floor(lv / 8)), PosX: Math.floor(k / 3), PosY: 1 + k % 3 };
            for (const f of ["Menh", "Ngoai", "ThanPhap", "Noi"]) x[f] = (v[f] + (v[f + "TT"] || 0) * (lv - 1)) * m;
            return x;
          });
          return require_battle().simulate(c.doiMinh(), doi, { name1: G().DisplayName, name2: smTen[n - 1], khiThe1: G().KhiThe });
        }
        const BK_GIO = 5, BK_LUOT = 10, BK_BAC = { 1: 4e4, 2: 24e3, 3: 12e3, 4: 6e3 }, BK_TEN = { 1: "Ngọc", 2: "Kim", 3: "Ngân", 4: "Đồng" };
        const BK_CHU = { 1: 8, 2: 8, 3: 5, 4: 5 }, BK_KHO = { 1: 6, 2: 4, 3: 2, 4: 1 }, bkKho = (ID) => {
          const t = Math.floor(ID / 100);
          return BK_KHO[t] + Math.min(2, Math.floor((ID % 100 - 1) * 3 / BK_CHU[t]));
        };
        const bkChu = (ID) => {
          const t = Math.floor(ID / 100), i = ID % 100;
          let q = i;
          for (let k = 1; k < t; k++) q += BK_CHU[k];
          return i > BK_CHU[t] ? 0 : q;
        };
        function bkRec() {
          const u = db.user, n = ngay();
          if (!u.BKsv2 || u.BKsv2.ngay !== n) {
            const giu = u.BKsv2 && u.BKsv2.giu, o = {};
            for (let t = 1; t <= 4; t++) for (let i = 1; i <= 8; i++) o[t * 100 + i] = bkChu(t * 100 + i);
            if (giu) o[giu.ID] = 0;
            u.BKsv2 = { ngay: n, o, luot: 0, giu: giu || null };
          }
          return u.BKsv2;
        }
        const bkPhut = (g) => Math.floor((Math.min(now(), g.Tu + BK_GIO * 36e5) - g.Thu) / 6e4), bkBac = (g) => Math.max(0, Math.floor(BK_BAC[Math.floor(g.ID / 100)] * bkPhut(g) / 60));
        const bkTT = (k) => ({
          ConLuot: BK_LUOT - k.luot,
          GiuGio: BK_GIO,
          Giu: k.giu && { ID: k.giu.ID, Loai: Math.floor(k.giu.ID / 100), DangCo: bkBac(k.giu), ConGiay: Math.max(0, Math.ceil((k.giu.Tu + BK_GIO * 36e5 - now()) / 1e3)) },
          Ds: Object.keys(k.o).map(Number).map((ID) => {
            const t = Math.floor(ID / 100);
            return { ID, Loai: t, Ten: "Bảo khố " + BK_TEN[t], BacMoiGio: BK_BAC[t], Toi: !!k.giu && k.giu.ID === ID, Chu: k.o[ID] ? giuTT(k.o[ID], bkKho(ID), ID) : null };
          })
        });
        lenh("BaoKhoInfo", () => {
          can("baoKho", "Hoàng Triều Bảo Khố");
          return bkTT(bkRec());
        });
        lenh("ChiemBaoKho", (d) => {
          can("baoKho", "Hoàng Triều Bảo Khố");
          coDoi();
          const k = bkRec(), ID = d.ID | 0;
          if (!(ID in k.o)) loi("Bảo khố không tồn tại");
          if (k.giu) loi("Mỗi lúc chỉ giữ được một bảo khố, thu xong đã");
          if (k.luot >= BK_LUOT) loi("Hôm nay đã hết lượt chiếm bảo khố");
          k.luot += 1;
          let r = null;
          if (k.o[ID]) r = giuDanh(k.o[ID], bkKho(ID), ID);
          const thang = !r || r.win === 1;
          if (thang) {
            k.o[ID] = 0;
            k.giu = { ID, Tu: now(), Thu: now() };
          }
          return { Battle: r && r.replay, Thang: thang, Info: bkTT(k) };
        });
        lenh("ThuBaoKho", () => {
          can("baoKho", "Hoàng Triều Bảo Khố");
          const k = bkRec(), g = k.giu;
          if (!g) loi("Bạn chưa giữ bảo khố nào");
          const het = now() >= g.Tu + BK_GIO * 36e5, p = bkPhut(g), n = bkBac(g);
          if (p < 1 && !het) loi("Chưa có sản lượng, lát nữa quay lại");
          g.Thu += p * 6e4;
          if (het) {
            k.giu = null;
            k.o[g.ID] = bkChu(g.ID);
          }
          return { PhanThuongList: phat([["BAC", n]]), DaTha: het, Info: bkTT(k) };
        });
        const LD_LUOT = 10, LD_HOI = 18e5, LD_KHO = [1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 8], ldBac = (b) => 12e3 + 3e3 * (LD_KHO[b - 1] - 1), LD_BOT = ["1,1", "3,0", "0,3", "2,2", "4,1", "1,4", "3,3", "5,2", "2,5", "4,4", "5,5"];
        function ldRec() {
          const u = db.user, t = now(), s = u.LDsv2 || (u.LDsv2 = { ngay: "", bot: {}, luot: LD_LUOT, hoi: t, cho: "0,0", diem: 0 });
          if (s.ngay !== ngay()) {
            s.ngay = ngay();
            s.bot = {};
            LD_BOT.forEach((p, i) => {
              if (p !== s.cho) s.bot[p] = i + 1;
            });
          }
          if (s.luot >= LD_LUOT) s.hoi = t;
          else {
            const n = Math.floor((t - s.hoi) / LD_HOI);
            if (n > 0) {
              s.luot = Math.min(LD_LUOT, s.luot + n);
              s.hoi = s.luot >= LD_LUOT ? t : s.hoi + n * LD_HOI;
            }
          }
          return s;
        }
        const ke = (a, b) => {
          const [x, y] = a.split(",").map(Number), [m, n] = b.split(",").map(Number);
          return Math.max(Math.abs(x - m), Math.abs(y - n)) === 1;
        };
        const ldtTT = (s) => {
          const L = [];
          for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) {
            const p = x + "," + y, b = s.bot[p];
            L.push({ O: p, Toi: p === s.cho, DiDuoc: ke(p, s.cho), Chu: b ? { ...giuTT(b, LD_KHO[b - 1], 500 + b), ThuongBac: ldBac(b) } : null });
          }
          return { Luot: s.luot, LuotToiDa: LD_LUOT, HoiSauGiay: s.luot >= LD_LUOT ? 0 : Math.ceil((s.hoi + LD_HOI - now()) / 1e3), Diem: s.diem, BanDo: L };
        };
        lenh("LanhDiaMotNguoiInfo", () => {
          can("lanhDia", "Lãnh Địa");
          return ldtTT(ldRec());
        });
        lenh("DiLanhDia", (d) => {
          can("lanhDia", "Lãnh Địa");
          coDoi();
          const s = ldRec(), p = String(d.O || "");
          if (!/^[0-5],[0-5]$/.test(p)) loi("Ô này nằm ngoài lãnh địa");
          if (p === s.cho) loi("Đang đứng ở ô này");
          if (!ke(p, s.cho)) loi("Chỉ đi được sang ô kề bên");
          if (s.luot < 1) loi("Hết lượt đi, chờ hồi lượt");
          if (s.luot >= LD_LUOT) s.hoi = now();
          s.luot -= 1;
          let r = null;
          const b = s.bot[p];
          if (b) r = giuDanh(b, LD_KHO[b - 1], 500 + b);
          const thang = !r || r.win === 1;
          if (thang) {
            s.cho = p;
            if (b) {
              delete s.bot[p];
              s.diem += 10;
            }
          }
          return { Battle: r && r.replay, Thang: thang, PhanThuongList: phat(thang && b ? [["BAC", ldBac(b)]] : []), Info: ldtTT(s) };
        });
        const chHien = (x) => x.Loai !== 5 || !!c.cfgNV(x.CodeName).VoCongMacDinhStr && (!globalThis.PB || globalThis.PB.moNV(x.CodeName)), chNgay = (x) => x.Loai === 0 || x.Loai === 4, chCo = (x) => "CHTB" + CH.indexOf(x) + ";", chHet = (x) => chNgay(x) && (G().GhiChuTrongNgay || "").includes(chCo(x)), CH_BAC = 0.25, chSo = (x) => x.Loai === 0 ? x.Count * CH_BAC : x.Count;
        const chTT = () => ({ Diem: G().DiemCHThanBi || 0, Ds: CH.filter(chHien).map((x) => ({ ...x, Count: chSo(x), Ma: CH.indexOf(x), MoiNgay: chNgay(x) ? 1 : 0, HetLuot: chHet(x) })) });
        lenh("CuaHangThanBiInfo", () => {
          can("cuaHangThanBi", "Cửa Hàng Thần Bí");
          return chTT();
        });
        lenh("MuaCuaHangThanBi", (d) => {
          can("cuaHangThanBi", "Cửa Hàng Thần Bí");
          const x = Number.isInteger(d.Ma) ? CH[d.Ma] : null, n = d.SoLuong === void 0 ? 1 : Math.floor(+d.SoLuong);
          if (!x || !chHien(x)) loi("Vật phẩm này không bán");
          if (!(n >= 1 && n <= 99)) loi("Số lượng không hợp lệ");
          if (chHet(x)) loi("Hôm nay đã đổi món này, mai quay lại");
          if (chNgay(x) && n > 1) loi("Món này mỗi ngày chỉ đổi một lần");
          const gia = x.DiemCan * n;
          if ((G().DiemCHThanBi || 0) < gia) loi("Không đủ điểm");
          const L = phat([[x.Loai === 11 || x.Loai === 12 ? "M" + x.CodeName : x.Loai === 0 ? "BAC" : x.CodeName, chSo(x) * n, x.Level]]);
          if (!L.length) loi("Vật phẩm này chưa đổi được");
          if (chNgay(x)) G().GhiChuTrongNgay = (G().GhiChuTrongNgay || "") + chCo(x);
          G().DiemCHThanBi -= gia;
          return { PhanThuongList: L, Info: chTT() };
        });
        if (H) for (const k of ["RequestLayDeTu", "RequestBuyVatPham"]) {
          const h = H[k];
          if (h) H[k] = (ws, d) => {
            const a = G().Vang;
            h(ws, d);
            const t = a - G().Vang;
            if (t > 0 && mo("cuaHangThanBi")) {
              G().DiemCHThanBi = (G().DiemCHThanBi || 0) + t;
              db.save();
            }
          };
        }
        const QUE = [[30, "BAC", 1e5], [25, "VANG", 50], [15, "VP_BINH_RUOU", 5], [12, "VP_HOP_VANG", 2], [12, "VP_HOP_VANG_KEY", 2], [5, "VANG", 200], [1, "VANG", 500]], QUE_VIEC = 3, HD = /HDHN[A-Z]+;/g;
        const queTT = () => {
          const g = G().GhiChuTrongNgay || "", n = new Set(g.match(HD) || []).size;
          return { DaLam: Math.min(n, QUE_VIEC), CanLam: QUE_VIEC, DaRut: g.includes("RutQueTienNhan;"), ListPhanThuong: QUE.map(([tl, Name, Count]) => ({ Name, Count, TyLe: tl })) };
        };
        lenh("TienNhanChiLoInfo", () => {
          can("tienNhan", "Tiên Nhân Chỉ Lộ");
          return queTT();
        });
        lenh("RutQue", () => {
          can("tienNhan", "Tiên Nhân Chỉ Lộ");
          const q = queTT();
          if (q.DaRut) loi("Hôm nay đã rút quẻ rồi");
          if (q.DaLam < QUE_VIEC) loi("Làm đủ " + QUE_VIEC + " việc được tính cho quẻ hôm nay rồi hãy rút");
          let r = Math.random() * 100, x = QUE[QUE.length - 1];
          for (const y of QUE) {
            r -= y[0];
            if (r < 0) {
              x = y;
              break;
            }
          }
          G().GhiChuTrongNgay += "RutQueTienNhan;";
          return { PhanThuongList: phat([[x[1], x[2]]]), Info: queTT() };
        });
        return R;
      };
    }
  });

  // vao.js
  globalThis.napLuat = (duLieu) => {
    globalThis.__o = globalThis.__o || {};
    globalThis.__duLieu = duLieu;
    globalThis.__mvlAcc = "choithu";
    try {
      const l = localStorage.getItem("mvl-luu-1");
      if (l) {
        JSON.parse(l);
        globalThis.__o["choithu.json"] = l;
      }
    } catch {
    }
    const fs = require_fs(), mod = require_handlers(), ws = { readyState: 1, send() {
    }, close() {
    } }, nk = globalThis.__nhatKy = [];
    const log = (...a) => {
      nk.push(a.join(" "));
      if (nk.length > 80) nk.shift();
    };
    let ra = null;
    const H = mod({ send: (w, t, x) => {
      if (ra) ra.push({ m: t, d: JSON.parse(JSON.stringify(x === void 0 ? null : x)) });
    }, log, PORT: 0 });
    Object.assign(H, require_them()({ send: (w, t, x) => {
      if (ra) ra.push({ m: t, d: JSON.parse(JSON.stringify(x === void 0 ? null : x)) });
    }, H }));
    const goi = (m, d) => {
      const h = H[m];
      if (!h) throw Error("khong co lenh " + m);
      const L = ra = [];
      try {
        globalThis.__nhip();
        h(ws, d);
      } finally {
        ra = null;
      }
      const t = "Notify" + m.slice(7);
      return (L.find((x) => x.m === t) || L.find((x) => x.m.startsWith(t)) || L[0] || { d: { ErrorCode: 1, ErrorMessage: "Không có trả lời" } }).d;
    };
    const T = "choithu.json", O = globalThis.__o;
    const moi = () => {
      const c = O[T], b = O[T + ".bak"];
      delete O[T];
      delete O[T + ".bak"];
      try {
        return JSON.parse(JSON.stringify(globalThis.__moc.nap().user));
      } finally {
        if (c !== void 0) O[T] = c;
        if (b !== void 0) O[T + ".bak"] = b;
      }
    };
    const thay = (s) => {
      const d = globalThis.__moc.db, c = O[T];
      O[T] = JSON.stringify(s);
      try {
        d.user = globalThis.__moc.nap().user;
      } catch (e) {
        O[T] = c;
        throw e;
      }
      d.save();
    };
    return {
      moi,
      thay,
      goi,
      nguoi() {
        globalThis.__nhip();
        return JSON.parse(JSON.stringify(globalThis.__moc.db.user));
      },
      co() {
        return fs.existsSync("choithu.json");
      },
      dat(o) {
        fs.writeFileSync("x.tmp", JSON.stringify(o));
        fs.renameSync("x.tmp", "choithu.json");
      },
      xoa() {
        try {
          fs.unlinkSync("choithu.json");
          fs.unlinkSync("choithu.json.bak");
          localStorage.removeItem("mvl-luu-1");
        } catch {
        }
      },
      mo() {
        let s = null;
        try {
          s = localStorage.getItem("mvl-luu-1");
        } catch {
        }
        if (!s) return false;
        try {
          JSON.parse(s);
        } catch {
          return false;
        }
        globalThis.__o["choithu.json"] = s;
        return true;
      }
    };
  };
})();
