function login(){
    if(user.value=="admin" && pass.value=="123"){
        localStorage.setItem("login","1");
        location="index.html";
    } else alert("Sai");
}

function checkLogin(){
    if(!localStorage.getItem("login")) location="login.html";
}

function logout(){
    localStorage.clear();
    location="login.html";
}

function taoDuLieuDemo(){
    if(!localStorage.getItem("phong")){
        let demo=[
            {maphong:"P01",loaiphong:"VIP",giaphong:500000,trangthai:"Trống",anh:"imgs/PhongVip.jpg"},
            {maphong:"P02",loaiphong:"Thường",giaphong:300000,trangthai:"Trống",anh:"imgs/PhongThuong.jpg"},
            {maphong:"P03",loaiphong:"Đôi",giaphong:400000,trangthai:"Trống",anh:"imgs/PhongDoi.jpg"}
        ];
        localStorage.setItem("phong",JSON.stringify(demo));
    }
}

function resetDemo(){
    localStorage.clear();
    location.reload();
}

let phongList=JSON.parse(localStorage.getItem("phong"))||[];
let dpList=JSON.parse(localStorage.getItem("dp"))||[];
let hdList=JSON.parse(localStorage.getItem("hd"))||[];

function hienThiPhong(){
    phongList=JSON.parse(localStorage.getItem("phong"))||[];
    let html="";
    phongList.forEach(p=>{
        html+=`<tr>
        <td>${p.maphong}</td>
        <td>${p.loaiphong}</td>
        <td>${p.giaphong}</td>
        <td>${p.trangthai}</td>
        <td><img src="${p.anh}" width="80"></td>
        </tr>`;
    });
    dsPhong.innerHTML=html;
}

function datPhong(){
    let maphong=maphong_dp.value;
    let phong=phongList.find(p=>p.maphong==maphong);

    if(!phong) return alert("Sai phòng");
    if(phong.trangthai=="Đã đặt") return alert("Đã đặt");

    let dp={
        madat:madat.value,
        makh:makh_dp.value,
        maphong,
        ngaynhan:ngaynhan.value,
        ngaytra:ngaytra.value
    };

    dpList.push(dp);
    phong.trangthai="Đã đặt";

    localStorage.setItem("dp",JSON.stringify(dpList));
    localStorage.setItem("phong",JSON.stringify(phongList));

    hienThiDP(); hienThiPhong();
}

function xoaDP(i){
    let dp=dpList[i];
    let phong=phongList.find(p=>p.maphong==dp.maphong);
    if(phong) phong.trangthai="Trống";

    dpList.splice(i,1);
    localStorage.setItem("dp",JSON.stringify(dpList));
    localStorage.setItem("phong",JSON.stringify(phongList));

    hienThiDP(); hienThiPhong();
}

function hienThiDP(){
    let html="";
    dpList.forEach((d,i)=>{
        html+=`<tr>
        <td>${d.madat}</td>
        <td>${d.makh}</td>
        <td>${d.maphong}</td>
        <td>${d.ngaynhan}</td>
        <td>${d.ngaytra}</td>
        <td><button onclick="xoaDP(${i})">Xóa</button></td>
        </tr>`;
    });
    dsDP.innerHTML=html;
}

function chonThanhToan(){
    if(pttt.value=="qr"){
        qrBox.style.display="block";
        qrImg.src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=ThanhToanKhachSan";
    } else qrBox.style.display="none";
}

function taoHD(){
    let dp=dpList.find(d=>d.madat==madat_hd.value);
    if(!dp) return alert("Sai mã");

    let phong=phongList.find(p=>p.maphong==dp.maphong);

    let days=(new Date(dp.ngaytra)-new Date(dp.ngaynhan))/(1000*60*60*24);
    let tong=days*phong.giaphong;

    let hd={
        mahd:mahd.value,
        madat:madat_hd.value,
        tong,
        pttt:pttt.value
    };

    hdList.push(hd);
    localStorage.setItem("hd",JSON.stringify(hdList));

    hienThiHD();
}

function hienThiHD(){
    let html="";
    hdList.forEach(h=>{
        html+=`<tr>
        <td>${h.mahd}</td>
        <td>${h.madat}</td>
        <td>${h.tong}</td>
        <td>${h.pttt}</td>
        </tr>`;
    });
    dsHD.innerHTML=html;
}