// JavaScript
console.log('Hello world!');

const main = document.querySelector('#main-image');
const thumbs = document.querySelectorAll('.thumb');
const text = document.querySelector('#caption');

// クリックで切り替え
// thumbs.forEach(function(item, index) {
//   item.onclick = function() {
//     // console.log(this.dataset.image);
//     main.src = this.dataset.image;
//   }
// });


// 確認
// console.log(main);
// console.log(thumbs);

thumbs.forEach(function(item, index) {
  item.onmouseover = function() {
      //console.log(this.dataset.image);
          main.src = this.dataset.image;
          text.textContent = this.title;
  }
});

//イベントリスナーで書き換え
// thumbs.forEach(function (item, index) {
//   function change() {
//     main.src = this.dataset.image;
//   }
//   item.addEventListener('mouseover', change);
// });