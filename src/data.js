export const sites={all:{name:'Kawasan Desa Merah Putih',desc:'Masterplan edukatif yang menghubungkan fasilitas ekonomi desa, dapur produksi makanan, dan sekolah.',center:[0,0,0],size:'3 lokasi',type:'Masterplan',dist:100},kop:{name:'Kopdes Merah Putih',desc:'Interpretasi desain Agrinas 18 November 2025: gudang utama, gerai depan, klinik, pupuk dan LPG.',center:[-22,0,-8],size:'600 m²',type:'30 × 20 m',dist:48},sppg:{name:'Dapur SPPG',desc:'Rekonstruksi denah DED BGN 2025, lembar 64–68. Bangunan inti 20 × 20 m dengan teras dan ruang gas tambahan.',center:[17,0,-8],size:'400 m²',type:'20 × 20 m',dist:41},school:{name:'Sekolah penerima',desc:'Titik ilustratif penyaluran makanan bergizi kepada siswa. Bukan model sekolah tertentu.',center:[22,0,22],size:'144 m²',type:'12 × 12 m',dist:33}};
// Local floor-plan coordinates: x from left to right; z from rear to front, in metres.
const room=(site,id,name,a,b,c,d,kind,color,desc,group=id)=>({site,id,name,x:(site==='kop'?-37:7)+(a+c)/2,z:-18+(b+d)/2,w:c-a,d:d-b,kind,c:color,desc,group});
const K=(...a)=>room('kop',...a), S=(...a)=>room('sppg',...a);
const col={retail:'#eaded2',office:'#e0e0dc',storage:'#c5c7c4',wet:'#b5d5d9',clean:'#d8e2e4',staff:'#dfd7c7',utility:'#c9c8c1',prep:'#dce2d6'};
const R=(site,id,name,x,z,w,d,kind,c,desc)=>({site,id,name,x,z,w,d,kind,c,desc,group:id});
export const rooms=[
K('gudang','Gudang bahan pokok',3.5,0,30,14,'warehouse',col.storage,'Gudang utama berdenah terbuka dengan rak, palet dan sirkulasi barang.'),
K('pupuk','Gudang pupuk',0,0,4,6,'fertilizer',col.utility,'Gudang pupuk 4 × 6 m sesuai paparan Agrinas.'),
K('lpg','Area LPG',0,6,3.5,10,'gas',col.utility,'Penyimpanan LPG bersubsidi; tata letak visual bukan spesifikasi keselamatan.'),
K('klinik','Klinik desa',0,10,3.5,20,'clinic',col.office,'Klinik desa 3,5 × 10 m, meja konsultasi dan ranjang pemeriksaan.'),
K('gerai','Gerai toko',3.5,14,20.5,20,'store',col.retail,'Gerai 17 × 6 m dengan rak barang dan kasir, sesuai ukuran paparan Agrinas.'),
K('apotek','Apotek & simpan pinjam',20.5,14,25,20,'pharmacy',col.retail,'Area layanan tambahan, posisi dan ukuran interpretatif.'),
K('logistik','Loading / akses gudang',25,14,30,20,'loading',col.storage,'Akses barang dari halaman depan menuju gudang utama.'),
K('koridorK','Akses gudang',0,10,3.5,10.01,'none',col.storage,'Akses ilustratif.'),
// SPPG: plan sheet 64, 20 x 20 m core. Irregular rooms decomposed into rectangular sub-zones.
S('toilet1','Toilet staf 1',0,0,2,1.5,'toilet',col.wet,'Toilet di dalam zona hunian staf.'),
S('staff1a','Ruang tidur staf 1',2,0,3.5,1.5,'none',col.staff,'Area tidur staf.','staff1'),
S('staff1','Ruang tidur staf 1',0,1.5,3.5,4,'bed',col.staff,'Ruang istirahat staf.','staff1'),
S('staff2','Ruang tidur staf 2',0,4,3.5,6.5,'bed',col.staff,'Ruang istirahat staf.','staff2'),
S('toilet2','Toilet staf 2',0,6.5,2,8,'toilet',col.wet,'Toilet staf.'),
S('staff2a','Akses ruang staf 2',2,6.5,3.5,8,'none',col.staff,'Bagian dari ruang tidur staf 2.','staff2'),
S('toilet3','Toilet kepala SPPG',0,8,2,9.5,'toilet',col.wet,'Toilet kepala SPPG.'),
S('headA','Akses ruang kepala',2,8,3.5,9.5,'none',col.staff,'Bagian ruang kepala SPPG.','head'),
S('head','Ruang tidur Ka. SPPG',0,9.5,3.5,12,'bed',col.staff,'Ruang istirahat kepala SPPG.','head'),
S('toilet4','Toilet ruang kerja',0,12,2,13.5,'toilet',col.wet,'Toilet ruang kerja.'),
S('adminA','Akses ruang kerja',2,12,3.5,13.5,'none',col.office,'Bagian ruang kerja.','admin'),
S('admin','Ruang kerja SPPI',0,13.5,3.5,16.5,'office',col.office,'Meja kerja dan administrasi.','admin'),
S('nutrition','Ruang konsultasi gizi',0,16.5,2.5,20,'office',col.office,'Meja konsultasi ahli gizi.'),
S('lobby','Lobby / ruang tamu',2.5,16.5,7,20,'lobby',col.office,'Akses pengunjung dan ruang tunggu.'),
S('toilet5','Toilet umum 1',3.5,0,5.5,1.5,'toilet',col.wet,'Toilet umum.'),
S('toilet6','Toilet umum 2',5.5,0,7.5,1.5,'toilet',col.wet,'Toilet umum.'),
S('janitor','Gudang janitor',3.5,1.5,7.5,3,'janitor',col.utility,'Penyimpanan alat kebersihan.'),
S('storage','Gudang bahan kering',3.5,3,7.5,6,'warehouse',col.storage,'Penyimpanan bahan kering di rak.'),
S('wet','Gudang bahan basah',3.5,6,7.5,9.5,'cold',col.wet,'Penyimpanan bahan basah, chiller dan freezer.'),
S('milk','Ruang simpan susu',3.5,9.5,7.5,11.5,'cold',col.clean,'Penyimpanan susu.'),
S('wash','Ruang cuci bahan makanan',3.5,11.5,7,14.5,'wash',col.wet,'Pencucian bahan mentah.'),
S('receive','Penerimaan bahan makanan',3.5,14.5,7,16.5,'receive',col.storage,'Pemeriksaan dan penerimaan bahan.'),
S('prepA','Akses persiapan',7.5,0,8.75,3.5,'none',col.prep,'Akses ke gudang alat dapur.','prep'),
S('tools','Gudang alat dapur',8.75,0,11.75,3.5,'warehouse',col.storage,'Rak peralatan dapur.'),
S('prep','Area persiapan bahan makanan',7.5,3.5,11.75,8.5,'prep',col.prep,'Meja persiapan bahan dan pemisahan kerja.','prep'),
S('prepB','Akses persiapan bawah',7.5,8.5,10,11.5,'none',col.prep,'Bagian area persiapan.','prep'),
S('cook','Ruang produksi / rice cooking',11.75,0,20,8.5,'cook',col.clean,'Ruang produksi luas, kompor, rice cooker dan exhaust. Rice cooking berada di sisi kiri bawah ruang produksi.'),
S('result','Ruang simpan hasil pengolahan',10,8.5,13.5,11.5,'dispatch',col.clean,'Transit makanan matang sebelum packing.','packing'),
S('packingA','Area packing atas',13.5,8.5,20,11.5,'none',col.clean,'Bagian ruang packing.','packing'),
S('portion','Ruang packing',13.5,11.5,20,17.5,'portion',col.clean,'Meja pemorsian dan pengemasan makanan.','packing'),
S('tray','Ruang simpan food tray',10,11.5,13.5,14.5,'warehouse',col.clean,'Penyimpanan food tray bersih.'),
S('dirty','Ruang cuci food tray',10,14.5,13.5,16.5,'dirty',col.wet,'Area cuci food tray.'),
S('loading','Area loading / masuk',7,11.5,10,20,'loading',col.storage,'Pintu masuk sisi depan, akses ke penerimaan dan persiapan.'),
S('lockerA','Akses loker',10,16.5,11.75,17.5,'none',col.utility,'Akses loker pria.'),
S('men','Locker pria',10,17.5,11.75,20,'locker',col.utility,'Ruang loker pria.'),
S('women','Locker wanita',11.75,16.5,13.5,20,'locker',col.utility,'Ruang loker wanita.'),
S('dispatch','Area distribusi makanan / keluar',13.5,17.5,20,20,'dispatch',col.clean,'Pintu keluar distribusi makanan pada sisi depan kanan.'),
S('gas','Ruang gas',20,3.5,21.5,7,'gas',col.utility,'Ruang gas tambahan di sisi kanan sesuai denah; instalasi teknis tidak dimodelkan.'),
R('school','class1','Ruang kelas',19,22,6,12,'class','#d4c4a1','Kelas ilustratif sebagai tempat siswa menerima makanan.'),R('school','class2','Ruang penerima MBG',25,22,6,12,'class','#c2d5a8','Titik edukatif penerimaan dan pembagian makanan bergizi.')];
// Avoid overlap at the rear-left fertilizer bay; split the open warehouse into two rectangles.
const warehouse=rooms.find(r=>r.id==='gudang');warehouse.x=-37+(4+30)/2;warehouse.w=26;
rooms.splice(1,0,K('gudangA','Perluasan gudang utama',3.5,6,4,14,'none',col.storage,'Bagian gudang utama.','gudang'));
rooms.splice(rooms.findIndex(r=>r.id==='koridorK'),1);
export const tour=['gudang','gerai','logistik','receive','storage','wash','prep','cook','portion','dispatch','class2','dirty'];

// Vehicle positions are derived from the current front entrances, not the old rear road.
export const docks=Object.fromEntries(['logistik','loading','dispatch','class2'].map(id=>{const r=rooms.find(r=>r.id===id);return [id,[r.x,id==='class2'?r.z-r.d/2-2.9:r.z+r.d/2+4.2]]}));
// Each frame is [seconds, x, z, heading, activity]. Front of truck is local -Z.
const headingN=0,headingE=-Math.PI/2,headingS=Math.PI,headingW=Math.PI/2,road=8.9;
const [kx,kz]=docks.logistik,[lx,lz]=docks.loading,[dx,dz]=docks.dispatch,[sx,sz]=docks.class2;
export const deliveryRoutes=[
 [[0,kx,kz,headingS,'Muat bahan di Kopdes'],[5,kx,kz,headingS,'Muat bahan di Kopdes'],[7,kx,road,headingS,'Keluar dari loading Kopdes'],[8,kx,road,headingE,'Belok ke jalan'],[17,lx,road,headingE,'Menuju SPPG'],[18,lx,road,headingS,'Bersiap mundur'],[20,lx,lz,headingS,'Mundur ke loading SPPG'],[27,lx,lz,headingS,'Bongkar bahan — loading SPPG'],[29,lx,road,headingS,'Keluar dari loading SPPG'],[30,lx,road,headingW,'Kembali ke Kopdes'],[39,kx,road,headingW,'Kembali ke Kopdes'],[40,kx,road,headingS,'Bersiap mundur'],[42,kx,kz,headingS,'Parkir loading Kopdes'],[64,kx,kz,headingS,'Muat bahan di Kopdes']],
 [[0,dx,dz,headingS,'Muat makanan — pintu distribusi'],[30,dx,dz,headingS,'Muat makanan — pintu distribusi'],[32,dx,road,headingS,'Keluar dari pintu distribusi'],[33,dx,road,headingE,'Menuju sekolah'],[34,sx,road,headingE,'Menuju sekolah'],[35,sx,road,headingN,'Bersiap mundur ke sekolah'],[38,sx,sz,headingN,'Mundur ke titik penerima MBG'],[46,sx,sz,headingN,'Serah terima makanan di sekolah'],[49,sx,road,headingN,'Keluar dari sekolah'],[50,sx,road,headingW,'Kembali ke SPPG'],[51,dx,road,headingW,'Kembali ke SPPG'],[52,dx,road,headingS,'Bersiap mundur'],[54,dx,dz,headingS,'Parkir pintu distribusi'],[64,dx,dz,headingS,'Muat makanan — pintu distribusi']]
];
export function sampleDelivery(route,t){t=((t%64)+64)%64;let i=0;while(i<route.length-2&&t>=route[i+1][0])i++;const a=route[i],b=route[i+1],u=(t-a[0])/(b[0]-a[0]),delta=Math.atan2(Math.sin(b[3]-a[3]),Math.cos(b[3]-a[3]));return {x:a[1]+(b[1]-a[1])*u,z:a[2]+(b[2]-a[2])*u,angle:a[3]+delta*u,activity:b[4]};}
