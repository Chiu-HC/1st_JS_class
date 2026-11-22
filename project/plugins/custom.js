// 確保牆面載入完成才會開始作業
onload = () => {
  // 素材提供的瀑布流，第三方套件將牆面的圖片一個個顯示
  // var grid = document.querySelector('#lokiPark article.row');
  // var msnry = new Masonry(grid, { percentPosition: 'true' });
  new Masonry(document.querySelector('#lokiPark article.row'), {
    percentPosition: 'true',
  });

  // meun的背景特效 scroll 改變
  const changeMenuByScroll = () => {
    // if (window.innerWidth < 992) return;
    document
      .querySelector('nav.navbar')
      .classList.toggle('init', scrollY <= 500 && window.innerWidth >= 992);
  };

  window.addEventListener('scroll', changeMenuByScroll);
  window.addEventListener('resize', changeMenuByScroll);
  changeMenuByScroll();

  // 啟用 AOS
  AOS.init({
    offset: 400,
  })
  // 設計 cookie 同意
  //-------------------
  const cookieStr = 'cookieAgree=yes';
  const cookieNode = document.querySelector('#lokiCookie');

  // 先判斷之前有沒有同意，還沒同意就跳廣告
  if (!document.cookie.includes(cookieStr)) {
    // console.log('show it');
    cookieNode.style.display = 'block';

    cookieNode.querySelector('button').addEventListener('click', () => {
      document.cookie = `${cookieStr};max-age=${60 * 60 * 24 * 180};sameSite-Lax`;
      cookieNode.remove();
    });

  } else console.log('has');

};
