async function run() {
  const res = await fetch('https://www.ycombinator.com/companies/sherpa');
  const html = await res.text();
  console.log(html.substring(0, 2000));
}
run();
