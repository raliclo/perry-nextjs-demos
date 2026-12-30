class Shape { #name: string; constructor(name: string) { this.#name = name; } get label() { return `<${this.#name}>`; } }
class Box extends Shape { size = 2; area() { return this.size ** 2; } }
const boxes = ["a", "b"].map((name) => new Box(name));
console.log(boxes.map((box) => box.label + box.area()).join(" "), [1, 2, 3].map((x) => x * 2), { deep: { list: [1, { two: 2 }] } });
function* count(n: number) { for (let i = 0; i < n; i++) yield i; }
console.log([...count(4)], new Map([["k", new Set([1, 2])]]), JSON.stringify({ d: new Date(0), n: null, u: undefined }));
try { (null as any).x; } catch (error: any) { console.log(error.name, error.message); }
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
for await (const value of (async function* () { await wait(1); yield "one"; yield "two"; })()) console.log(value);
console.log(await Promise.allSettled([Promise.resolve(1), Promise.reject(new Error("no")).catch((e) => e.message)]));
