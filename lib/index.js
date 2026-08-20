import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "开关插座数量";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "socket_count",
    description: "开关插座数量：按参数精确计算，返回详细结果。",
    parameters: {"area":{"type":"number","required":true,"description":"套内面积（平方米）"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const area = Number(a.area);
  const sockets = Math.round(area * 0.5);
  const switches = Math.round(area * 0.15);
  return { output: { area, suggested_sockets: sockets, suggested_switches: switches, note: "经验值：插座约0.5个/m²、开关约0.15个/m²（100m²≈50插座15开关）。厨房插座要翻倍，电视墙/书桌集中布置。" } };
})(args),
  }));
}

export { apply, inject, name };
