/**
 * Dữ liệu thông tin dự án Gamuda Central Park - Tháp Brighton
 * Tách biệt hoàn toàn khỏi giao diện để dễ dàng cập nhật, mở rộng.
 */
window.LEARNING_DATA = {
  siteTitle: "Gamuda Central Park",
  siteSubtitle: "Tháp Brighton · Yên Sở, Hà Nội",
  lastUpdated: "31/12/2026",

  categories: [
    {
      id: "tong-quan",
      name: "Tổng quan dự án",
      shortName: "Tổng quan",
      icon: "building",
      description:
        "Giới thiệu chung về Gamuda Central Park, 3 tòa tháp A-B-C, Tháp Brighton và tổng thể khu đô thị Gamuda City."
    },
    {
      id: "tour-360",
      name: "Trải nghiệm 360°",
      shortName: "Xem 360°",
      icon: "globe",
      description:
        "Tham quan thực tế ảo 360° toàn cảnh dự án Gamuda Central Park – Tháp Brighton."
    },
    {
      id: "vi-tri",
      name: "Vị trí & Kết nối",
      shortName: "Vị trí",
      icon: "map",
      description:
        "Kết nối giao thông khu vực Yên Sở: đường Vành đai 3, cao tốc Pháp Vân - Cầu Giẽ, Bến xe Yên Sở và quy hoạch xung quanh."
    },
    {
      id: "mat-bang",
      name: "Mặt bằng & Căn hộ",
      shortName: "Mặt bằng",
      icon: "layout",
      description:
        "Mặt bằng tầng điển hình Tháp Brighton (tầng 8-12 & 15-40) cùng thông số và thiết kế 6 loại hình căn hộ."
    },
    {
      id: "tien-ich",
      name: "Tiện ích & Không gian sống",
      shortName: "Tiện ích",
      icon: "sparkles",
      description:
        "Hệ thống 50 hạng mục tiện ích nội khu (trong nhà, tầng 1, tầng 6) và không gian công viên 300 ha."
    },
    {
      id: "ban-giao",
      name: "Tiêu chuẩn bàn giao",
      shortName: "Bàn giao",
      icon: "clipboard",
      description:
        "Danh mục 14 hạng mục vật liệu và thương hiệu thiết bị bàn giao dự kiến tại Tháp Brighton."
    },
    {
      id: "tien-do",
      name: "Tiến độ xây dựng",
      shortName: "Tiến độ",
      icon: "clock",
      description:
        "Cập nhật tiến độ thi công thực tế Quý IV/2026 và lộ trình mở bán – bàn giao dự kiến."
    }
  ],

  lessons: [
    // ======================== 1. TỔNG QUAN DỰ ÁN ========================
    {
      id: "tong-quan-central-park",
      categoryId: "tong-quan",
      title: "Giới thiệu Gamuda Central Park & 3 Tòa tháp",
      summary:
        "Tổ hợp căn hộ cao cấp thuộc cộng đồng Gamuda Land tại Yên Sở, gồm 3 tòa tháp A, B, C (Tháp Brighton) giữa không gian công viên 300 ha.",
      images: [
        {
          src: "assets/images/hero-3-towers.jpg",
          caption: "3 Tòa Tháp – Kiến tạo chuẩn sống hiện đại tại Central Park (Gamuda Land)"
        },
        {
          src: "assets/images/park-300ha.jpg",
          caption: "Không gian căn hộ trong công viên 300 ha tại Central Park"
        }
      ],
      sections: [
        {
          heading: "Định vị & Quy mô tổng thể",
          paragraphs: [
            "**Central Park – A Gamuda Land Community** (Gamuda Central Park) do **Gamuda Land** phát triển tại khu vực Yên Sở, Hà Nội, theo mô hình *'Căn hộ trong công viên 300 ha'*.",
            "Dự án gồm **3 tòa tháp ký hiệu A, B và C** bố trí dọc theo trục cảnh quan Hồ Yên Sở và khu quy hoạch Trung tâm thương mại. Trong đó, **Tòa B** mang tên **Tháp Brighton (Brighton Tower)**."
          ]
        }
      ]
    },
    {
      id: "tong-mat-bang-gamuda-city",
      categoryId: "tong-quan",
      title: "Tổng mặt bằng & Phân khu Gamuda City",
      summary:
        "Vị trí 3 tòa tháp A, B, C tiếp giáp trực diện Hồ Yên Sở trong tổng thể đại đô thị Gamuda City.",
      images: [
        {
          src: "assets/images/tmb-3-towers.jpg",
          caption: "Vị trí 3 tòa tháp A, B, C tiếp giáp Hồ Yên Sở và khu Trung tâm thương mại"
        },
        {
          src: "assets/images/gamuda-city-overview.jpg",
          caption: "Tổng thể các phân khu thuộc Gamuda City tại Yên Sở"
        }
      ],
      sections: [
        {
          heading: "Các phân khu chính trong tổng thể Gamuda City",
          table: {
            headers: ["Phân khu / Khu vực", "Vị trí trên bản đồ tổng thể"],
            rows: [
              ["Hồ Yên Sở & Công viên Yên Sở", "Phía Tây/Trung tâm, tiếp giáp trục Giải Phóng và Pháp Vân – Cầu Giẽ"],
              ["Gamuda Central", "Lõi trung tâm phía Nam Hồ Yên Sở, liền kề trục đường Vành đai 3"],
              ["Gamuda Plaza", "Phía Bắc Gamuda Central, tiếp giáp mặt Hồ Yên Sở"],
              ["Gamuda Lake", "Phía Nam Công viên Yên Sở"],
              ["Gamuda Gardens", "Phía Đông đường Tam Trinh và Vành đai 3"]
            ]
          }
        }
      ]
    },

    // ======================== 2. TRẢI NGHIỆM 360 ĐỘ ========================
    {
      id: "tham-quan-360-du-an",
      categoryId: "tour-360",
      title: "Tham quan toàn cảnh 360° dự án Gamuda Central Park",
      summary:
        "Kéo chuột hoặc chạm để xoay góc nhìn 360°, phóng to/thu nhỏ và di chuyển qua các điểm nhìn của dự án.",
      tour360: {
        embedUrl: "https://kuula.co/share/collection/7Tqry?logo=1&info=1&fs=1&vr=0&sd=1&thumbs=1",
        directUrl: "https://kuula.co/post/n1/collection/7Tqry"
      },
      sections: []
    },

    // ======================== 3. VỊ TRÍ & KẾT NỐI ========================
    {
      id: "vi-tri-ket-noi-giao-thong",
      categoryId: "vi-tri",
      title: "Tâm điểm kết nối giao thông Yên Sở",
      summary:
        "Kết nối nhanh chóng tới đường Vành đai 3, đường Đỗ Mười, cao tốc Pháp Vân - Cầu Giẽ, đường Tam Trinh và Bến xe Yên Sở.",
      images: [
        {
          src: "assets/images/location-traffic.jpg",
          caption: "Kết nối Vành đai 3, cao tốc Pháp Vân – Cầu Giẽ và Bến xe Yên Sở"
        },
        {
          src: "assets/images/regional-links.jpg",
          caption: "Sơ đồ liên kết vùng cửa ngõ phía Nam Hà Nội"
        },
        {
          src: "assets/images/yen-so-bus-station.jpg",
          caption: "Bến xe khách Yên Sở (dự kiến hoạt động từ 10/2026)"
        }
      ],
      sections: [
        {
          heading: "Các trục giao thông huyết mạch",
          bullets: [
            "**Đường Vành đai 3 & Đường Đỗ Mười**: Chạy ngang phía Bắc cụm 3 tòa tháp, kết nối trực tiếp cầu Thanh Trì đi Hải Phòng, Bắc Ninh hoặc vào trung tâm thành phố.",
            "**Cao tốc Pháp Vân – Cầu Giẽ**: Nút giao tiếp cận chỉ trong vài phút di chuyển, kết nối các tỉnh phía Nam.",
            "**Các trục hướng tâm**: Đường Tam Trinh, Đường Giải Phóng (QL1A) kết nối thuận tiện tới cầu Vĩnh Tuy, cầu Chương Dương và sân bay Nội Bài."
          ]
        }
      ]
    },
    {
      id: "quy-hoach-ha-tang-tham-khao",
      categoryId: "vi-tri",
      title: "Bản đồ quy hoạch & Các tuyến Metro quanh khu vực",
      summary:
        "Hình ảnh tham khảo vị trí khu đất cạnh Công viên Yên Sở cùng định hướng các tuyến đường sắt đô thị (Metro) trên bản đồ quy hoạch.",
      images: [
        {
          src: "assets/images/planning-map-guland.jpg",
          caption: "Bản đồ quy hoạch khu vực Yên Sở – Thanh Trì và các tuyến Metro (Nguồn tham khảo: Guland)"
        }
      ],
      sections: [
        {
          heading: "Mạng lưới Metro theo bản đồ quy hoạch tham khảo",
          paragraphs: [
            "Theo bản đồ quy hoạch tham khảo khu vực Công viên Yên Sở – Tứ Hiệp, khu vực này nằm gần giao điểm định hướng của nhiều tuyến đường sắt đô thị gồm: **Tuyến Metro số 1, 3, 4, 7, 8 và 10**."
          ]
        }
      ]
    },

    // ======================== 3. MẶT BẰNG & CĂN HỘ ========================
    {
      id: "mat-bang-dien-hinh-brighton",
      categoryId: "mat-bang",
      title: "Mặt bằng tầng điển hình Tháp Brighton (Tòa B)",
      summary:
        "Thiết kế 3 cánh chữ Y (B1, B2, B3) với 29 căn hộ/tầng và 4 hướng tầm nhìn rộng mở.",
      images: [
        {
          src: "assets/images/brighton-floor-8-12.jpg",
          caption: "Mặt bằng tầng điển hình Tầng 8-12 Tháp Brighton"
        },
        {
          src: "assets/images/brighton-floor-15-40.jpg",
          caption: "Mặt bằng tầng điển hình Tầng 15-31 & 35-40 Tháp Brighton"
        }
      ],
      sections: [
        {
          heading: "Cấu trúc 3 cánh & 4 hướng tầm nhìn (View)",
          paragraphs: [
            "Tháp Brighton thiết kế theo hình **chữ Y gồm 3 cánh B1 (9 căn), B2 (10 căn) và B3 (10 căn)**, tổng cộng **29 căn hộ/tầng**."
          ],
          table: {
            headers: ["Hướng", "Tầm nhìn chính"],
            rows: [
              ["Phía Bắc", "City & Shopping Mall View (Hướng thành phố & Trung tâm thương mại)"],
              ["Phía Tây", "Lake & Yen So Park View (Hướng Hồ & Công viên Yên Sở)"],
              ["Phía Đông", "Red River View (Hướng Sông Hồng)"],
              ["Phía Nam", "Traditional Park & Future Development (Hướng công viên truyền thống)"]
            ]
          }
        }
      ]
    },
    {
      id: "chi-tiet-loai-hinh-can-ho",
      categoryId: "mat-bang",
      title: "6 loại hình căn hộ Tháp Brighton (Studio – 3PN)",
      summary:
        "Thông số diện tích thông thủy (NFA), diện tích tim tường (GFA) và layout 3D bóc mái từng loại căn hộ.",
      images: [
        {
          src: "assets/images/unit-studio.jpg",
          caption: "Layout 3D căn hộ Studio"
        },
        {
          src: "assets/images/unit-1br.jpg",
          caption: "Layout 3D căn hộ 1 Phòng ngủ (1BR)"
        },
        {
          src: "assets/images/unit-2br-a.jpg",
          caption: "Layout 3D căn hộ 2 Phòng ngủ loại A (2BR-A)"
        },
        {
          src: "assets/images/unit-2br-b.jpg",
          caption: "Layout 3D căn hộ 2 Phòng ngủ loại B (2BR-B)"
        },
        {
          src: "assets/images/unit-3br-a.jpg",
          caption: "Layout 3D căn hộ 3 Phòng ngủ loại A (3BR-A)"
        },
        {
          src: "assets/images/unit-3br-b.jpg",
          caption: "Layout 3D căn hộ 3 Phòng ngủ loại B (3BR-B)"
        }
      ],
      sections: [
        {
          heading: "Bảng diện tích dự kiến theo loại hình căn hộ",
          table: {
            headers: ["Loại căn hộ", "Số lượng / tầng", "Diện tích thông thủy (Tầng 8-12)", "Diện tích thông thủy (Tầng 15-31 & 35-40)", "Mã căn"],
            rows: [
              ["Studio (ST)", "2 căn", "36,2 – 38,6 m² (Tim tường: 40,4 – 43,3 m²)", "36,7 – 39,3 m² (Tim tường: 40,6 – 43,6 m²)", "B1-06, B2-04"],
              ["1 Phòng ngủ (1BR)", "3 căn", "42,4 m² (Tim tường: 46,9 m²)", "42,9 m² (Tim tường: 47,3 m²)", "B2-10, B3-01, B3-10"],
              ["2 Phòng ngủ A (2BR-A)", "12 căn", "60,9 – 63,3 m² (Tim tường: 67,4 – 70,1 m²)", "61,6 – 64,1 m² (Tim tường: 67,8 – 70,5 m²)", "B1-07..09, B2-01..03, B2-07..09, B3-02..04"],
              ["2 Phòng ngủ B (2BR-B)", "6 căn", "71,6 – 72,3 m² (Tim tường: 78,9 – 79,4 m²)", "72,3 – 73,1 m² (Tim tường: 79,4 – 79,8 m²)", "B1-01..03, B3-07..09"],
              ["3 Phòng ngủ A (3BR-A)", "3 căn", "97,0 – 97,4 m² (Tim tường: 108,1 m²)", "99,1 – 99,2 m² (Tim tường: 108,3 m²)", "B1-04, B2-06, B3-06 (Căn góc)"],
              ["3 Phòng ngủ B (3BR-B)", "3 căn", "87,9 – 88,7 m² (Tim tường: 98,3 – 99,6 m²)", "89,6 – 90,8 m² (Tim tường: 98,5 – 99,8 m²)", "B1-05, B2-05, B3-05 (Căn góc)"]
            ]
          }
        }
      ]
    },

    // ======================== 4. TIỆN ÍCH & KHÔNG GIAN SỐNG ========================
    {
      id: "tien-ich-noi-khu-tang-1",
      categoryId: "tien-ich",
      title: "Tiện ích trong nhà & Ngoài trời Tầng 1",
      summary:
        "8 tiện ích khối đế Tháp Brighton (The Library, Creative Studios, Private Study Pods...) và 20 tiện ích ngoài trời Tầng 1.",
      images: [
        {
          src: "assets/images/amenity-study-pod.jpg",
          caption: "Phòng học cá nhân (Private Study Pods) – Tiện ích trong nhà"
        },
        {
          src: "assets/images/amenity-playground.jpg",
          caption: "Sân chơi tổ chim (Bird's Nest Playground) – Tiện ích ngoài trời Tầng 1"
        }
      ],
      sections: [
        {
          heading: "Tiện ích trong nhà Tháp Brighton (8 hạng mục)",
          bullets: [
            "**Sảnh cư dân** (Residence Lobby) & **Quầy đón tiếp** (Reception)",
            "**Lounge cộng đồng** (Arrival Lounge) & **Không gian đọc** (The Library)",
            "**Phòng sáng tạo nội dung** (Creative Studios) & **Phòng học cá nhân** (Private Study Pods)",
            "**Khu thư tín & nhận hàng** (Parcel & Mail Suite) & **Cổng an ninh** (Controlled Access Entry)"
          ]
        },
        {
          heading: "20 Tiện ích ngoài trời Tầng 1",
          table: {
            headers: ["Nhóm tiện ích", "Danh sách hạng mục (Số thứ tự trên Master Plan)"],
            rows: [
              ["Thư giãn & Cảnh quan", "1. Khu vườn thiền · 2. Chòi tập yoga · 3. Đường dạo massage chân · 9. Ghế nghỉ · 12. Khu vườn âm nhạc · 13. Đồi cỏ picnic"],
              ["Thể thao & Vui chơi", "10. Sân trượt ván · 11. Sân chơi tổ chim · 14. Sân bóng rổ · 15. Sân pickleball · 16. Sân tập thể dục thiếu niên"],
              ["Cộng đồng & Tiếp cận", "4. Bãi gửi xe tạm · 5. Khu vườn trẻ mầm non · 7. Ghi để xe đạp · 8. Điểm đón-trả khách · 17. Quảng trường trình diễn · 18. Gian hàng di động · 19. Đường chỉ dẫn xe đạp · 20. Bãi gửi xe"]
            ]
          }
        }
      ]
    },
    {
      id: "tien-ich-tang-6-va-cong-vien",
      categoryId: "tien-ich",
      title: "Tổ hợp tiện ích Tầng 6 & Bể bơi bốn mùa",
      summary:
        "22 tiện ích nghỉ dưỡng trên cao tại Tầng 6: Làn bơi Olympic, Bể bơi vô cực, Bể bơi trong nhà, Hydro Spa, Sunken Lounge và Rạp chiếu phim ngoài trời.",
      images: [
        {
          src: "assets/images/amenity-infinity-pool.jpg",
          caption: "Bể bơi vô cực tiêu chuẩn Olympic tại Tầng 6"
        },
        {
          src: "assets/images/amenity-indoor-pool.jpg",
          caption: "Bể bơi trong nhà (Indoor Pool) phục vụ bốn mùa"
        }
      ],
      sections: [
        {
          heading: "22 Tiện ích ngoài trời Tầng 6",
          table: {
            headers: ["Phân khu", "Danh sách hạng mục (Số 21 – 42 trên Master Plan)"],
            rows: [
              ["Tổ hợp Bể bơi & Thư giãn", "21. Phòng thay đồ · 22. Quầy bar đại dương · 23. Khu tắm nắng · 24. Bể sục (Hydro Spa) · 25. Chòi nghỉ bể bơi · 26. Làn bơi Olympic · 27. Yoga dưới nước · 28. Bể trẻ em · 29. Tắm tráng · 30. Lối dạo bộ ngắm cảnh"],
              ["Thể thao & Sức khỏe", "31. Sân tập Golf mini · 32. Khu vườn nhiệt đới · 33. Đường dạo massage chân · 34. Sân tennis · 35. Vườn trẻ em (Kids Club) · 36. Sân thể dục người cao tuổi"],
              ["Giải trí & Cộng đồng", "37. Sân cỏ đa năng · 38. Rạp chiếu phim ngoài trời · 39. Khu vực BBQ ngoài trời · 40. Khu vực BBQ riêng tư · 41. Khu sinh hoạt cộng đồng · 42. Khu thư giãn Sunken Lounge"]
            ]
          }
        }
      ]
    },

    // ======================== 5. TIÊU CHUẨN BÀN GIAO ========================
    {
      id: "tieu-chuan-ban-giao-brighton",
      categoryId: "ban-giao",
      title: "Danh mục vật liệu & Thiết bị bàn giao Tháp Brighton (Dự kiến)",
      summary:
        "Chi tiết 14 hạng mục hoàn thiện cơ bản với các thương hiệu Bosch/Teka, Grohe/Toto, Daikin/Panasonic, Yale/Philips, An Cường...",
      images: [
        {
          src: "assets/images/handover-table.jpg",
          caption: "Bảng Điều kiện bàn giao (dự kiến) – Tháp Brighton"
        }
      ],
      sections: [
        {
          heading: "Bảng 14 hạng mục bàn giao dự kiến",
          table: {
            headers: ["STT", "Hạng mục", "Mô tả & Thương hiệu dự kiến"],
            rows: [
              ["1", "Trần", "Trần thạch cao và sơn hoàn thiện"],
              ["2", "Sàn", "Phòng khách, phòng ngủ: Sàn gỗ công nghiệp · Các khu vực khác: Gạch Porcelain"],
              ["3", "Tường", "Tường bả & sơn hoàn thiện"],
              ["4", "Cửa", "Cửa chính: Cửa gỗ công nghiệp chống cháy · Cửa phòng khác: Cửa gỗ · Cửa phòng tắm: Cửa ABS · Khóa thông minh: Yale, Philips hoặc tương đương"],
              ["5", "Hệ thống đèn chiếu sáng", "Philips, SJLite hoặc tương đương"],
              ["6", "Hệ thống chuông hình", "ABB, Honeywell hoặc tương đương"],
              ["7", "Cửa sổ & cửa logia", "Cửa kính khung nhôm (Hyundai, Xingfa hoặc tương đương)"],
              ["8", "Lan can", "Lan can thép"],
              ["9", "Tủ bếp trên & tủ bếp dưới", "An Cường, Minh Long hoặc tương đương"],
              ["10", "Thiết bị bếp", "Bếp, hút mùi, chậu rửa, vòi: Bosch, Teka hoặc tương đương"],
              ["11", "Thiết bị vệ sinh & phụ kiện", "Thiết bị vệ sinh: Grohe, Toto hoặc tương đương · Gương · Vách tắm kính"],
              ["12", "Bình nóng lạnh", "Ariston, Ferroli hoặc tương đương"],
              ["13", "Điều hoà", "Inverter 2 chiều: Daikin, Panasonic hoặc tương đương"],
              ["14", "Công tắc & Ổ cắm", "Hager, Schneider hoặc tương đương"]
            ]
          },
          paragraphs: [
            "*Thông tin chính thức và chi tiết về danh mục vật liệu bàn giao sẽ được quy định cụ thể trong Hợp Đồng Mua Bán.*"
          ]
        }
      ]
    },

    // ======================== 6. TIẾN ĐỘ XÂY DỰNG ========================
    {
      id: "tien-do-thi-cong-q4-2026",
      categoryId: "tien-do",
      title: "Tiến độ thi công Quý IV/2026 & Lộ trình dự kiến",
      summary:
        "Hình ảnh công trường thực tế Tháng 10 – Tháng 12/2026 dưới sự thi công của Tổng thầu Phục Hưng Holdings.",
      images: [
        {
          src: "assets/images/progress-oct-2026.jpg",
          caption: "Hiện trạng công trường 3 tòa tháp – Tháng 10/2026"
        },
        {
          src: "assets/images/progress-dec-2026.jpg",
          caption: "Cập nhật tiến độ thi công phần thân – Tháng 12/2026"
        }
      ],
      sections: [
        {
          heading: "Tiến độ thực tế & Lộ trình dự kiến",
          bullets: [
            "**Tổng thầu thi công**: **Phục Hưng Holdings**, duy trì **5 cẩu tháp** và xe bơm hoạt động liên tục **3 ca/ngày**.",
            "**Thi công phần thân**: Tháng 10/2026 triển khai cột, vách tầng 1 – tầng 2 cả 3 tòa A, B, C; đến Tháng 12/2026 tiếp tục lên tầng khối đế.",
            "**Mở bán đợt 1 (dự kiến)**: Quý IV/2026.",
            "**Thời gian bàn giao (dự kiến)**: Năm 2029."
          ]
        }
      ]
    }
  ]
};
