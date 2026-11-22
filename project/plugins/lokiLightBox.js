(() => {
    const initLightBox = () => {
        const lightBox = document.querySelector('#lokiLightBox');
        const targetControl = lightBox.querySelector('.control');
        const mainZone = lightBox.querySelector('.mainZone');

        document.querySelectorAll('#lokiPark .col').forEach(item => {
            // 建立縮圖與文字到燈箱下排
            const minImg = item.querySelector('img').cloneNode();
            minImg.dataset.str = item.querySelector('h5').textContent;
            targetControl.appendChild(minImg);

            // 開啟燈箱
            item.addEventListener('click', () => {
                lightBox.classList.add('open');
                // 一打開就準備換圖片
                minImg.click(); // 用JS幫指定圖做click
            });
            // 對小圖規畫點擊事件 "e = event"
            minImg.addEventListener('click', (e) => {
                //console.log('click');
                //     mainZone.querySelector('img').src = e.target.src;
                //     mainZone.querySelector('p').textContent = e.target.dataset.str;
                mainZone.querySelector('img').src = minImg.src;
                mainZone.querySelector('p').textContent = minImg.dataset.str;
            });
        });

        // 點背景外部區域關閉燈箱
        lightBox.querySelector('.backdrop').addEventListener('click', (e) => {
            lightBox.classList.remove('open');
        });
    };

    initLightBox();
})(); // IIFE
