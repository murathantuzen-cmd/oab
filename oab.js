let ogrenciler = JSON.parse(localStorage.getItem('ogrenciler')) || []

function toplamBagisiBul() {
    let toplamBagis = 0
    for (let i = 0; i < ogrenciler.length; i++) {
        toplamBagis += ogrenciler[i].bagis
    }
    return toplamBagis
}

function ogrenciTanimla() {
    let ogrenci = { sinif: "", isim: "", bagis: 0, tarih: "" }
    let sinif1 = prompt("Öğrencinin sınıfını giriniz: ")
    let isim1 = prompt("Öğrencinin ismini giriniz: ")
    let bagis1 = Number(prompt("Öğrencinin bağış miktarını giriniz: "))
    let tarih1 = new Date()
    let tarih2 = tarih1.getFullYear() + "." + Number(tarih1.getMonth() + 1) + "." + tarih1.getDate() + "." + tarih1.getHours() + "." + tarih1.getMinutes() + "." + tarih1.getSeconds()
    ogrenci.sinif = sinif1
    ogrenci.isim = isim1
    ogrenci.bagis = bagis1
    ogrenci.tarih = tarih2
    ogrenciler.push(ogrenci)
    
    localStorage.setItem('ogrenciler', JSON.stringify(ogrenciler))
    bagislariGoster()
}

function bagislariGoster() {
    console.clear()
    let toplamBagis = toplamBagisiBul()
    console.log("-----------------------------------------------------------------------------------")
    console.log("Toplam bağış miktarı : " + toplamBagis)
    let i = 0
    while (true) {
        if (i == ogrenciler.length) {
            console.log("-----------------------------------------------------------------------------------")
            break
        }
        console.log("-----------------------------------------------------------------------------------")
        console.log("Sınıf : " + ogrenciler[i].sinif + " | İsim : " + ogrenciler[i].isim + " | Bağış miktarı : " + ogrenciler[i].bagis + " | Tarih : " + ogrenciler[i].tarih)
        i++
    }
}

function verileriSil() {
    localStorage.removeItem('ogrenciler')
    ogrenciler = []
    console.clear()
    alert("Tüm kayıtlar başarıyla silindi!")
}

while (true) {
    let istek = Number(prompt("Bağış programına hoş geldin! Seçenekler: \r\n1-Yeni öğrenci gir. \r\n2-Bağışları göster.\r\n3-Kayıtları sil.\r\n4-Çık \r\nLütfen sayı giriniz ve seçeneklerden birini seçiniz: "))
    if (istek == 1) {
        ogrenciTanimla()
    } else if (istek == 2) {
        bagislariGoster()
    } else if (istek == 3) {
        verileriSil()
    } else if (istek == 4) {
        break
    } else {
        alert("Lütfen sayı giriniz veya seçeneklerden birini seçiniz!")
    }
}