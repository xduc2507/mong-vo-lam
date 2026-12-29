// Lich ra mat: game va trang gioi thieu cung doc tep nay. Muon mo ban moi chi can doi PB.nay
(typeof window==='undefined'?globalThis:window).PB={nay:'1.1.3',moSom:[],/* hoat dong mo truoc ban cua no, vd 'luanKiem' */
 // so, ten, ngay theo dung cac ban cua game goc. ai = so ai hanh tau mo toi ban do. them = ghi chu cho ban khong co ngay o ban goc
 ban:[
  {so:'1.0',ten:'Mở giang hồ',ngay:'01/10/2014',ai:40,nd:'Lục đại phái, đệ tử lúc mở game và 40 ải đầu',co:['hanhTau','deTu','vocong','trangBi','duyen','tranHinh','cho','thachDau','batCoc','dietMa','qua','thu','ban','chat','boiDuong'],nv:[]},
  {so:'1.1',ten:'Vạn dặm chiêu mộ',ngay:'09/10/2014',ai:40,nd:'Đợt cao thủ đầu tiên vào chợ và các bài thử sức',co:['luanKiem','hacMocNhai','camDia'],nv:['NV_QUACH_TINH','NV_CUU_MA_TRI','NV_HOANG_DUNG','NV_VUONG_NGU_YEN','NV_HU_TRUC','NV_DUONG_QUA','NV_THIEN_SON_DONG_LAO','NV_YEU_NGUYET']},
  {so:'1.1.1',ten:'Kỳ ngộ và cao thủ',ngay:'',them:'Kỳ ngộ, Tham Bái, Hứa Nguyện có ở bản gốc. Tháp, Khiêu chiến, Liên Đấu, Siêu Cúp là phần thêm',ai:40,nd:'Gặp người lạ dọc đường, thử sức với cao thủ',co:['kyNgo','thamBai','huaNguyen','thiLuyenThap','caoThu','lienDau','sieuCup'],nv:[]},
  {so:'1.1.2',ten:'Sơn Môn',ngay:'',them:'Có trong gói của bản gốc, chưa rõ ngày ra',ai:40,nd:'Dựng sáu công trình của môn phái',co:['sonMon'],nv:[]},
  {so:'1.1.3',ten:'Bảo Khố và Lãnh Địa',ngay:'',them:'Bản gốc ra sau, bản web mở sớm. Lãnh Địa rút gọn cho một người chơi',ai:40,nd:'Thu của trong bảo khố, mở mang lãnh địa',co:['baoKho','lanhDia'],nv:[]},
  {so:'1.1.4',ten:'Lập bang',ngay:'',them:'Kéo từ bản 1.2 của game gốc lên sớm',ai:40,nd:'Lập bang, cống hiến, làm nhiệm vụ bang',co:['bangHoi'],nv:[]},
  {so:'1.1.5',ten:'Cửa Hàng Thần Bí',ngay:'',them:'Bản gốc ra sau, bản web mở sớm',ai:40,nd:'Đổi điểm lấy đồ, rút quẻ mỗi ngày',co:['cuaHangThanBi','tienNhan'],nv:[]},
  {so:'1.2',ten:'Đoạn Thiên',ngay:'18/11/2014',ai:40,nd:'Chiến trường Đoạn Thiên, nâng võ công, cưỡi tọa kỵ',co:['doanThien','thamNgo','vatPham','leBao','toaKy','nguyenKhi'],nv:['NV_VUONG_TRUNG_DUONG','NV_LAM_TRIEU_ANH','NV_TRUONG_VO_KY','NV_TIEU_LONG_NU']},
  {so:'2.0',ten:'Quần Hùng Tranh Bá',ngay:'10/04/2015',ai:50,nd:'Công phá Quang Minh Đỉnh, thêm 10 ải',co:['quangMinhDinh'],nv:['NV_DONG_PHUONG_BAT_BAI','NV_DOC_CO_CAU_BAI','NV_TAY_MON_XUY_TUYET']},
  {so:'3.0',ten:'Hoàng Kim Giáp',ngay:'17/06/2015',ai:50,nd:'Trang bị hoàng kim',co:['hoangKim','khamNgoc'],nv:['NV_TRUONG_TAM_PHONG','NV_QUACH_TUONG','NV_DIEP_CO_THANH','NV_VO_NHAI_TU','NV_LY_TAM_HOAN','NV_PHONG_THANH_DUONG']},
  {so:'4.0',ten:'Mãnh Long Quá Giang',ngay:'18/08/2015',ai:70,nd:'Thần thú, chuyển sinh, thêm 20 ải',co:['thanThu','chuyenSinh'],nv:['NV_TAO_DIA_TANG','NV_BACH_PHAT_MA_NU','NV_HOANG_SAM_NU_TU']},
  {so:'5.0',ten:'Ngạo Thế Phong Vân',ngay:'14/10/2015',ai:70,nd:'Phong và Vân xuất thế',co:['duocVien'],nv:['NV_NHIEP_PHONG','NV_BO_KINH_VAN']},
  {so:'6.0',ten:'Loạn Giang Hồ',ngay:'03/02/2016',ai:80,nd:'Thiên Ma, thêm 10 ải cuối',co:['thienMa'],nv:['NV_VO_DANH']},
  {so:'7.0',ten:'Thiên Hạ Đệ Nhất',ngay:'14/04/2016',ai:80,nd:'Hùng Bá và thần binh truyền thuyết',co:['baoKhi'],nv:['NV_HUNG_BA']},
  {so:'8.0',ten:'Kiếm Thánh Chi Mộng',ngay:'11/08/2016',ai:80,nd:'Kiếm Thánh',co:['chienHon'],nv:['NV_KIEM_THANH']},
  {so:'9.0',ten:'Tình Nghĩa Giang Hồ',ngay:'25/10/2016',ai:80,nd:'Hai nhân vật Phong Vân cuối',co:['huyenKhi'],nv:['NV_TUYET_VO_THAN','NV_DE_NHI_MONG']},
  {so:'10.0',ten:'Hậu Phong Vân',ngay:'sau 2017',ai:80,nd:'Hai đệ tử mạnh nhất',co:[],nv:['NV_DE_THICH_THIEN','NV_TIEU_DAO_TU']}],
 // ma: [ten, mo ta ngan]
 phan:{hanhTau:['Hành tẩu','40 ải với cốt truyện, mỗi cửa chấm ba sao'],deTu:['Đệ tử','Thu nhận, lên cấp, xếp tối đa tám người ra trận'],vocong:['Võ công','Mỗi đệ tử có chiêu riêng, lắp thêm chiêu thức, bộ pháp, nội công'],trangBi:['Trang bị','Vũ khí, áo, mũ, trang sức, cường hóa bằng bạc'],duyen:['Duyên phận','Đúng người cùng đội hoặc đúng đồ thì tăng chỉ số'],tranHinh:['Trận hình','Kéo đệ tử tới chỗ muốn đứng'],cho:['Chợ','Thu nhận đệ tử theo ba hạng Giáp, Ất, Bính'],
  thachDau:['Thách Đấu','Tỷ thí với môn phái khác, có thể cược bạc'],batCoc:['Bắt Cóc','Thắng môn phái khác để lấy bạc và bắt nô lệ'],dietMa:['Diệt Ma','Cùng giang hồ vây đánh Tây Độc Âu Dương Phong'],qua:['Quà mỗi ngày','Quà đăng nhập và quà lên cấp'],
  boiDuong:['Bồi dưỡng','Tăng thêm bốn chỉ số gốc của đệ tử'],thamNgo:['Tham ngộ','Nâng cấp võ công'],khamNgoc:['Tinh luyện, khảm ngọc','Nâng trang bị sau khi cường hóa'],vatPham:['Chợ vật phẩm','Mua đồ dùng'],leBao:['Lễ bao','Gói đồ theo dịp'],kyNgo:['Kỳ ngộ','Gặp người lạ trên đường hành tẩu'],thamBai:['Tham Bái','Tham bái kiếm thần mỗi ngày để nhận quà'],huaNguyen:['Hứa Nguyện','Hứa nguyện để gặp đệ tử hữu duyên'],
  // phan them lay tu ban offline 4.3
  thiLuyenThap:['Thí Luyện Tháp','Phần thêm của bản web: thắng một tầng thì lên tầng sau'],caoThu:['Khiêu chiến cao thủ','Phần thêm của bản web: đấu với cao thủ do máy điều khiển'],lienDau:['Liên Đấu','Phần thêm của bản web: đấu vòng tính điểm'],sieuCup:['Siêu Cúp','Phần thêm của bản web: giải đấu loại'],
  sonMon:['Sơn Môn','Nâng công trình, thu hoạch cho môn phái'],baoKho:['Hoàng Triều Bảo Khố','Cử người giữ bảo khố để thu của'],lanhDia:['Lãnh Địa','Mở mang lãnh địa, rút gọn cho một người chơi'],cuaHangThanBi:['Cửa Hàng Thần Bí','Đổi điểm lấy đồ hiếm'],tienNhan:['Tiên Nhân Chỉ Lộ','Rút quẻ lấy quà'],
  thu:['Thư','Thư của bạn bè và quà của chủ game'],
  bangHoi:['Bang hội','Lập bang, cống hiến, nâng công trình'],doanThien:['Đoạn Thiên','Chiến trường giữa triều đình và giang hồ'],ban:['Bạn bè','Kết bạn, mời rượu để cùng thêm thể lực, gửi thư'],chat:['Chat','Trò chuyện với các môn phái trong thành'],
  hacMocNhai:['Hắc Mộc Nhai','Vượt ải liên tiếp, càng sâu thưởng càng lớn'],camDia:['Cấm Địa','Khiêu chiến cấm địa lấy phần thưởng lớn'],quangMinhDinh:['Quang Minh Đỉnh','Vượt tầng lấy Tẩy Tủy Đan'],luanKiem:['Luận Kiếm','Xếp hạng môn phái'],
  thanThu:['Thần Thú','Thu phục thần thú trên Thần Thú Đảo'],toaKy:['Tọa kỵ','Thú cưỡi tăng chỉ số'],duocVien:['Dược Viên','Trồng linh dược, thu Nguyên Khí Đan'],nguyenKhi:['Nguyên khí','Lắp nguyên khí cho đệ tử'],
  hoangKim:['Hoàng kim','Bộ trang bị hoàng kim'],baoKhi:['Bảo khí','Bảo khí lắp cho đệ tử'],chuyenSinh:['Chuyển sinh','Đệ tử tu lại để mạnh hơn'],chienHon:['Chiến hồn','Hồn đi cùng đệ tử'],thienMa:['Thiên Ma Lệnh','Lệnh bài khắc thuộc tính'],huyenKhi:['Huyền khí','Chế tác và lắp huyền khí']}};
{const G=typeof window==='undefined'?globalThis:window,P=G.PB,vt=s=>P.ban.findIndex(b=>b.so===s),n=vt(P.nay);
P.soAi=P.ban[n].ai;P.banAi=i=>P.ban.find(b=>i<b.ai);P.cua=k=>P.ban.find(b=>b.co.includes(k));P.mo=k=>P.moSom.includes(k)||P.ban.indexOf(P.cua(k))<=n;P.banNV=k=>P.ban.find(b=>b.nv.includes(k))||P.ban[0];P.thieu=['NV_TRUONG_TAM'];/* ban goc khong kem mo hinh 3D */P.moNV=k=>!P.thieu.includes(k)&&P.ban.indexOf(P.banNV(k))<=n;
// de tu chua ra mat khong nam trong luot thu nhan; ti le cac hang giu nguyen
P.khoaCho=D=>{const N=D['cfg_nhanvat.json'];for(const k in N)if(k.startsWith('NV_')&&!P.moNV(k))N[k].HeSoRandom=0;const H=D['cfg_huyetchien.json'];if(H)for(const t of H.NPCTeams)t.DoiHinh=t.DoiHinh.filter(x=>P.moNV(x.CodeName))}}
