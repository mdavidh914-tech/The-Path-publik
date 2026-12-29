export const detik = (menit: unknown) => typeof menit === "string" && /^\d+(:[0-5]\d){1,2}$/.test(menit) ? menit.split(":").reduce((s, x) => s * 60 + Number(x), 0) : NaN;
