//全域變數宣告區
//...

const fetchPath = './db.json';
// fetch(fetchPath, { method: 'GET' })
//     .then((response) => {
//         console.log(response);
//         return response.json();
//     .then((json) => console.log(json.nationalHolodays));

let nationalHoliday, pallet, booked;
let calendarCtrl;
let tableData = {
    //初始的表格資料
    totalPrice: 0, // 總價
    normalCount: 0, // 平日計數
    holidayCount: 0, // 假日計數
    pallet: {
        //營位資料 => 標題名稱、可賣數量、預約日金、小計、訂購數
        aArea: { title: '河畔 × A 區', sellCount: 0, sellInfo: '<div></div>', sumPrice: 0, orderCount: 0 },
        bArea: { title: '山間 × B 區', sellCount: 0, sellInfo: '<div></div>', sumPrice: 0, orderCount: 0 },
        cArea: { title: '平原 × C 區', sellCount: 0, sellInfo: '<div></div>', sumPrice: 0, orderCount: 0 },
        dArea: { title: '車屋 × D 區', sellCount: 0, sellInfo: '<div></div>', sumPrice: 0, orderCount: 0 }
    }
};


//------------init (初始化區)
dayjs.locale('zh-tw');
dayjs.extend(window.dayjs_plugin_localeData);
dayjs.extend(window.dayjs_plugin_isSameOrBefore); //擴充功能
dayjs.extend(window.dayjs_plugin_isBetween); //擴充功能

fetchData();
//----------- private methods (私有方法區)
async function fetchData() {
    const response = await fetch(fetchPath, { method: "GET" }); // 用 fetch 走去 db.json 那邊抓資料。await 的意思是「等檔案下載完才准往下一行走」。
    const json = await response.json(); // 把抓到的原始檔案，讓電腦看得懂的 JSON 物件。
    ({ nationalHoliday, pallet, booked } = json); // 把剛剛準備好的三個空箱子打開，把下載下來的資料精準地倒進去。

    // console.log(json);

    // calendarService();
    calendarCtrl = calendarService();
    calendarCtrl.print();
    calendarCtrl.refresh();

    // 綁定切換月份按鈕
    document.querySelector(".ctrlBtn").addEventListener("click", (e) => {
        e.preventDefault();
        calendarCtrl.swap(e.target.closest("a").getAttribute("href"));
    });

    // 選擇日期
    document.querySelector(".calendar").addEventListener("click", (e) => {
        e.preventDefault();
        const sltDay = e.target.closest(".selectDay");
        sltDay && calendarCtrl.choose(sltDay);
    });

    // 選擇房數
    const allSelect = document.querySelectorAll('#selectPallet select');
    allSelect.forEach((slt) => {
        slt.addEventListener('change', (e) => {
            e.preventDefault();
            tableData.totalPrice = 0;

            allSelect.forEach((node) => {
                tableData.totalPrice +=
                    node.value * tableData.pallet[node.name].sumPrice;
                tableData.pallet[node.name].orderCount = +node.value;
            });

            const { totalPrice, normalCount, holidayCount } = tableData;
            document.querySelector('#selectPallet>h3').textContent =
                `$${totalPrice}/${normalCount}晚平日，${holidayCount}晚假日`;
        });
    });

    // 按下預約按鈕
    const offcanvas = new bootstrap.Offcanvas(document.querySelector('.offcanvas'),
    );

    document
        .querySelector('#selectPallet button')
        .addEventListener('click', (e) => {
            e.preventDefault();

            let palletItemHtml = '';
            // const palletData=tableData.pallet;
            for (const key in tableData.pallet) {
                // console.log(key);
                if (tableData.pallet[key].orderCount === 0) continue;

                palletItemHtml +=
                    `<li class="list-group-item d-flex justify-content-between align-items-start">
                    <div class="ms-2 me-auto">
                        <div class="fw-bold">${tableData.pallet[key].title}</div>
                        <div>${tableData.pallet[key].sellInfo}</div>
                    </div>
                    <span class="badge bg-warning rounded-pill">x <span class="fs-6">${tableData.pallet[key].orderCount}</span>帳</span>
                </li>`;
            }
            document.querySelector('#orderForm ol').innerHTML = palletItemHtml;
            document.querySelector('#orderForm .card-header').textContent =
                document.querySelector('#selectPallet>h3').textContent;
            // 如果有沒有palletItems內容，就不開放提交
            document.querySelector('#orderForm button[type=submit]').disabled =
                !palletItemHtml;

            // 刷新 offcanvas 內容
            offcanvas.show();

        });

    //按下提交按鈕
    document
        .querySelector('#orderForm').addEventListener('submit', (e) => {
            e.preventDefault();

            if (!e.target.checkValidity()) {
                e.target.classList.add('was-validated');
                return;
            }

            // const tehForm = e.target.closest('form');
            const formData = new FormData(e.target);
            const formObj = Object.fromEntries(formData);


            const sleepDays = [];
            document
                .querySelectorAll('li.selectHead, li.selectConnect')
                .forEach((node) => sleepDays.push(node.dataset.date));
            formObj.selectDate = sleepDays;
            // formData.append('selectDate', JSON.stringify(sleepDays));

            const sellout = {};
            Object.keys(tableData.pallet).forEach((key) => {
                sellout[key] = tableData.pallet[key].orderCount;
            });
            formObj.sellout = sellout;
            // formData.append('sellout', JSON.stringify(sellout));

            // 提交後端
            fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                body: JSON.stringify(formObj),
                headers: { 'Content-Type': 'application/json; chartset=utf - 8' },
            })
                .then((response) => response.json())
                .then((result) => {
                    if (result?.id) {
                        alert('預約成功');
                        document.location.href = '/project/index.htm';
                    }
                });

            // console.log(Object.fromEntries(formData));
            // {
            //   "userName":"loki",
            //   "userPhone":"0988112233",
            //   "userMail":"loki@gmail.com",
            //   "selectDate":["2022-12-07","2022-12-08"],
            //   "sellout":{"aArea":0,"bArea":0,"cArea":4,"dArea":0},
            // }

        });
}

const calendarService = () => {
    let theDay = dayjs();
    const today = dayjs();
    // 左邊行事曆
    const objL = {
        listBox: "",
        title: "",
        thisDate: theDay, //.format(),
    };

    // 右邊行事曆
    const objR = {
        listBox: "",
        title: "",
        thisDate: theDay.add(1, "month"), //.format(),
    };
    // 建立行事曆
    const chooseDays = [null, null];

    const initTableData = JSON.stringify(tableData);

    const listMaker = (obj) => {
        // console.log(objL, objR);
        const firstDay = dayjs(obj.thisDate).startOf("month").day(); // 0: 星期天
        const totalDay = dayjs(obj.thisDate).daysInMonth(); // 30

        // step1. firstDay => 跑幾次 for 產生幾個空白
        /*
        1 => 0
        2 => 1
        3 => 2
        4 => 3
        5 => 4
        6 => 5
        0 or 7 => 6     
        */
        for (let i = 1; i < (firstDay || 7); i++) {
            obj.listBox += `<li class="JsCal"></li>`;
        }

        /* step2. 跑幾次帶值日子 */
        for (let i = 1; i <= totalDay; i++) {
            // obj.listBox += `<li class="JsCal">${i}</li>`;
            let className = "JsCal";
            const currentDate = obj.thisDate.date(i);
            const currentDateYMD = currentDate.format("YYYY-MM-DD");


            // 判斷class 外觀
            // 1.是否過期

            if (currentDate.isSameOrBefore(today)) className += " delDay";
            else {
                className += " selectDay";
                // 方法一：星期六日, dyajs().day() === 6 or 0
                // const getDay = obj.thisDate.date(i).day();
                // if (getDay === 6 || getDay === 0) className += " holiday"

                // 方法二：用1號在周幾, 推算1是否為假日
                /**
                 * 1號的day值=>0, i === 1,7,8,14,25,21,22,28,29
                 * 1號的day值=>1, i === 6,7,13,14,20,21,27,28
                 * 1號的day值=>2, i === 5,6,12,13,19,20,26,27
                 * 1號的day值=>3, i === 4,5,11,12,18,19,25,26
                 * 1號的day值=>4, i === 3,4,10,11,17,18,24,25
                 * 1號的day值=>5, i === 2,3,9,10,16,17,23,24
                 * 1號的day值=>6, i === 1,2,8,9,15,16,22,23
                 * 1號的day值=>x, (x+i)%7 === 0 or 1 都是紅字
                */
                //        if ((firstDay + i) % 7 < 2) className += " holiday";
                //    }
                // 2.是否國定假日 =>
                //     if (
                //         (firstDay + i) % 7 < 2 || nationalHoliday.includes(obj.thisDate.date(i).format("YYYY-MM-DD"))
                //     )
                //         className += " holiday";
                // }

                if ((firstDay + i) % 7 < 2 || nationalHoliday.includes(currentDateYMD))
                    className += " holiday";

                // 2-2. 是否客滿
                const currentBook = booked.find((item) => item.date === currentDateYMD);
                currentBook &&
                    Object.values(currentBook.sellout).reduce((a, c) => a + c, 0) ===
                    pallet.count &&
                    (className += " fullDay");
            }

            //     const isFull = true;
            //     if (isFull) className += " fullDay";
            // }

            // const holiday = nationalHoliday.find(
            //     (item) => item === obj.thisDate.date(i).format("YYYY-MM-DD"),
            // );
            // if (holiday) className += " holiday";
            // }

            //----------------------------- B. 插入 li
            obj.listBox += `<li class="${className}"data-date="${currentDateYMD}">${i}</li>`;
        }

        obj.title = `${dayjs.monthsShort()[obj.thisDate.month()]} ${obj.thisDate.year()}`;

        // return obj; // 有沒有都不重要
    };

    const listPrint = () => {

        listMaker(objL);
        listMaker(objR);

        // const result = listMaker(objL).listBox;

        // document.querySelector(".leftDayList").innerHTML = listMaker(objL).listBox;
        // document.querySelector(".rightDayList").innerHTML = listMaker(objR).listBox;

        document.querySelector(".leftDayList").innerHTML = objL.listBox;
        document.querySelector(".rightDayList").innerHTML = objR.listBox;
        document.querySelector(".leftBar>h4").innerHTML = objL.title;
        document.querySelector(".rightBar>h4").innerHTML = objR.title;

    };

    const chooseList = (node) => {
        const [fst, sec] = chooseDays;
        switch (true) {
            case !fst && !sec: // [null,null]
                chooseDays[0] = node;
                node.classList.add("selectHead");
                break;
            case fst && !sec: // [1st,null]
                chooseDays[1] = node;

                // 判斷是否為 [2nd,1st]
                is2before1 = dayjs(node.dataset.date).isSameOrBefore(
                    dayjs(chooseDays[0].dataset.date),
                );
                if (is2before1) { // 需要修正
                    chooseDays[0].classList.replace("selectHead", "selectFoot");
                    chooseDays[1].classList.add("selectHead");
                    [chooseDays[1], chooseDays[0]] = [chooseDays[0], chooseDays[1]];
                } else chooseDays[1].classList.add("selectFoot");

                // 補上 selectConnect
                document.querySelectorAll(".calendar li.selectDay").forEach((item) => {
                    const isBetween = dayjs(item.dataset.date).isBetween(
                        chooseDays[0].dataset.date,
                        chooseDays[1].dataset.date,
                    );
                    isBetween && item.classList.add("selectConnect");
                });

                tableMaker();
                break;
            default:
                // 拔頭尾
                chooseDays.forEach((item) =>
                    item.classList.remove("selectHead", "selectFoot"));
                // 拔身體
                document
                    .querySelectorAll("li.selectConnect")
                    .forEach((item) => item.classList.remove("selectConnect"));

                //新頭
                node.classList.add("selectHead");
                // chooseDays = [node, null];
                chooseDays[0] = node;
                chooseDays[1] = null;
                break;
        }
    };

    const changeMonth = (count) => {
        theDay = theDay.add(count, "month");
        objL.listBox = "";
        objL.thisDate = theDay;
        objR.listBox = "";
        objR.thisDate = theDay.add(1, "month");
    };

    const tableMaker = () => {
        //更新全域變數內的 tableData
        //Object.keys(tableData.pallet) ??
        tableData = JSON.parse(initTableData);

        // console.log(tableData);
        // return;
        const palletKeys = Object.keys(tableData.pallet); // ['aArea','bArea','cArea','dArea']

        // for (const key in tableData.pallet){
        //     tableData.pallet[key].sec=pallet[key].total;
        // }
        for (const key of palletKeys) {
            tableData.pallet[key].sellCount = pallet[key].total;
        }

        document.querySelectorAll('.selectHead,.selectConnect').forEach((node) => {
            const hasOrder = booked.find((item) => item.date === node.dataset.date);
            if (hasOrder) {
                for (const key in tableData.pallet) {
                    if (hasOrder) {
                        tableData.pallet[key].sellCount = Math.min(
                            tableData.pallet[key].sellCount,
                            pallet[key].total - hasOrder.sellout[key],
                        );
                    }
                }
            }
            for (const key of palletKeys) {
                if (tableData.pallet[key].sellCount > 0) {
                    const dayPriceKey = node.classList.contains('holiday')
                        ? 'holidayPrice'
                        : 'normalPrice';
                    const dayPrice = pallet[key][dayPriceKey];
                    tableData.pallet[key].sellInfo +=
                        `<div>${node.dataset.date}(${dayPrice})</div>`;
                    tableData.pallet[key].sumPrice += dayPrice;
                }
            }

            const holidayCountKey = node.classList.contains('holiday')
                ? 'holidayCount'
                : 'normalCount';
            tableData[holidayCountKey]++;
        });
        // document.querySelectorAll('.selectHead,.selectConnect').forEach((node)=>{
        //     for (const key in tableData.pallet){
        //         const hasOrder=booked.find((item)=>item.date===node.dataset.date);
        //         if (hasOrder){
        //             // tableData.pallet[key].sellCount-=hasOrder.sellout[key];
        //             tableData.pallet[key].sellCount=Math.min(
        //                 tableData.pallet[key].sellCount,
        //                 pallet[key].total-hasOrder.sellout[key],
        //             );
        //         }
        //     }
        // });



        tablePrint();

        // console.log("tableMaker");
        // console.log(tableDate,pallet);

    };

    const tablePrint = () => {
        //把全域變數內的 tableData印在畫面
        // console.log("tablePrint");
        document.querySelectorAll("#selectPallet select").forEach((node) => {
            const palletData = tableData.pallet[node.name];
            // const palletName = node.name;
            // const count = tableData.palletName[palletName].sellCount;
            const count = palletData.sellCount;
            let optionHtml = '';
            for (let i = 0; i <= count; i++)
                optionHtml += `<option value="${i}">${i}</option>`;
            node.innerHTML = optionHtml;
            node.disabled = !count; // method 3

            /**** 利用當前 node 找到爸爸的哥哥 td 初始化銷售資訊 */
            const nodeSellInfo = node.parentElement.previousElementSibling;
            nodeSellInfo.innerHTML = !count ? '' : palletData.sellInfo;

            /**** 更新剩餘?組 */
            // nodeSellInfo.previousElementSibling.children[1].children[0].textContent,
            nodeSellInfo.previousElementSibling.querySelector('span').textContent =
                count;

            /**** 更新table標題 */
            document.querySelector('#selectPallet>h3').textContent =
                `$${tableData.totalPrice} / ${tableData.normalCount}晚平日，${tableData.holidayCount}晚假日`;

        });

    };


    return {
        print: listPrint,
        swap: (v) => {
            changeMonth(v === "#prevCtrl" ? -1 : 1);
            listPrint();
        },
        choose: (node) => {
            if (node === chooseDays[0] && !chooseDays[1]) return;
            chooseList(node);
        },
        refresh: tablePrint,
    };
};


