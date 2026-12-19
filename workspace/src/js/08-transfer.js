function download(name, s, type = "application/json") {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([s], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
const enc = new TextEncoder(),
  rnd = (n) => crypto.getRandomValues(new Uint8Array(n)),
  base = (a) =>
    new Uint8Array(a).toBase64
      ? new Uint8Array(a).toBase64()
      : btoa(
          Array.from(new Uint8Array(a), (n) => String.fromCharCode(n)).join(""),
        ),
  un = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function aes(password, salt) {
  let k = await crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 600000, hash: "SHA-256" },
    k,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}
function backup() {
  modal(
    "导出加密工程",
    "<p>包含所有项目及成员资料。请另行传递密码，遗失无法恢复。点击保存下载。</p>" +
      field(
        "pw",
        "工程密码（至少 8 位，含大小写字母和特殊符号）",
        "",
        "password",
        "required minlength=8",
      ) +
      field("again", "确认密码", "", "password", "required"),
    async (v) => {
      if(!/[A-Z]/.test(v.pw)||!/[a-z]/.test(v.pw)||!/[!-/:-@[-`{-~]/.test(v.pw))throw Error("请包含英文大小写及特殊符号，例如 ! @ #");if (v.pw !== v.again) throw Error("密码不一致");
      let salt = rnd(16),
        iv = rnd(12),
        data = await crypto.subtle.encrypt(
          { name: "AES-GCM", iv },
          await aes(v.pw, salt),
          enc.encode(JSON.stringify(db)),
        );
      download(
        exportName(),
        JSON.stringify({
          version: 1,
          salt: base(salt),
          iv: base(iv),
          data: base(data),
        }),
      );
      D.close();
      return false;
    },
  );
}
async function restore(input) {
  let f = input.files[0];
  input.value = "";
  if (!f) return;
  modal(
    "导入工程",
    field("pw", "输入工程密码", "", "password", "required"),
    async (v) => {
      let a;
      try {
        let o = JSON.parse(await f.text());
        if (o.version !== 1) throw Error();
        a = JSON.parse(
          new TextDecoder().decode(
            await crypto.subtle.decrypt(
              { name: "AES-GCM", iv: un(o.iv) },
              await aes(v.pw, un(o.salt)),
              un(o.data),
            ),
          ),
        );
      } catch {
        throw Error("密码错误或文件无法读取");
      }
      if (
        a.schema !== 1 ||
        ![a.p, a.m, a.c].every(Array.isArray) ||
        a.c.some(
          (c) =>
            !a.p.some((p) => p.id === c.pid) ||
            c.ids.some((i) => !a.m.some((m) => m.id === i)),
        )
      )
        throw Error("版本或关联记录不兼容");
      if (
        !confirm(
          "仅虚构资料。预览备份：项目 " + a.p.length + "，成员 "+a.m.length+"，相机 "+a.c.length+"。保存到云端才会共享。备份计数 " +
            a.rev +
            "，当前保存计数 " +
            db.rev +
            (a.id === db.id && a.rev <= db.rev ? "（可能覆盖更新）" : "") +
            "。将替换全部本地项目，不合并。确认已备份？",
        )
      )
        return false;
      detail=false;migrateSpecial(a);manualOnly=true;db = a;
      pid = null;
      page = 0;
      filter = "";
      search = "";
    },
  );
}
render();

