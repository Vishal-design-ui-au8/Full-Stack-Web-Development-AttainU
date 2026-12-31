console.log("Part 1");
console.log("Generator");
const url =
  "https://raw.githubusercontent.com/attainu/curriculum-master-fullstack/master/coding-challenges/deep-dive/iterators-data.json?token=AOGF265VMPYWFKXO6RNGXPS67WAMM";
fetch(url)
  .then((res) => res.json())
  .then((res) => {
    function* data() {
      for (let i in res) {
        yield res[i];
      }
    }
    const g = data();
    for (let i of g) {
      console.log(`Post Id: ${i.id} Title: ${i.title}`);
    }
  })
  .catch((err) => console.log(err));
//iterators
setTimeout(() => {
  console.log("");
  console.log("");
  console.log("Part 2");
  console.log("iterators");
  iterator();
}, 500);
const iterator = () => {
  fetch(url)
    .then((res) => res.json())
    .then((res) => {
      const data = Object.entries(res);
      function title() {
        let titleIndex = 0;
        return {
          next: () => {
            return titleIndex < data.length
              ? { value: data[titleIndex++], done: false }
              : { value: undefined, done: true };
          },
        };
      }
      const output = title();
      console.log(output.next());
      console.log(output.next());
      for (let i of data) {
        console.log(`Post Id: ${i[1].id} Title: ${i[1].title}`);
      }
    })
    .catch((err) => console.log(err));
};