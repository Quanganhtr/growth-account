# Growth Account — Lịch sử thiết kế và phát triển

Bản tổng hợp cuộc trao đổi ngày 28–29/12/2026 để tiếp tục làm việc trong VS Code. Đây là bản tóm tắt theo chủ đề, không phải transcript nguyên văn. Các quyết định mới thay thế những thử nghiệm cũ. Các mức phí, lãi suất và quyền lợi bên dưới là giả định của prototype do nhóm thiết kế đưa ra.

## Bắt đầu phiên làm việc mới

Có thể dùng lời nhắc sau trong VS Code Chat.

> Đọc #file:CHAT_HISTORY.md và #file:README.md trước khi sửa. Kiểm tra hiện trạng trong src rồi thực hiện yêu cầu mới nhất của mình. Giữ các luồng khác hoạt động, không tự thay đổi quy tắc sản phẩm. Chỉ xuất HTML khi mình yêu cầu. Trả lời ngắn gọn bằng tiếng Việt.

- Project mô phỏng sản phẩm tiết kiệm trên điện thoại. Không mở tài khoản, đăng ký bảo hiểm hoặc trích tiền thật. Dữ liệu trong bộ nhớ sẽ mất khi tải lại.
- Mở cả thư mục Growth Account. Nhấn F5 hoặc chạy `npm run dev`. Với npm, mở [preview](http://127.0.0.1:5173/?style=app) hoặc [công cụ tính lãi nền tối](http://127.0.0.1:5173/?style=app#tinh-lai).
- HTML, CSS và JavaScript thuần. Node.js 20 trở lên, không cần cài thư viện. Lưu file trong src hoặc index.html để tải lại. Chạy `npm run check` rồi kiểm tra tương tác trên trình duyệt.
- **Chỉ cập nhật Nhu-Y-Test.html khi người dùng yêu cầu xuất HTML.** Đây là bản gửi test cũ. Index hiện phụ thuộc các file trong src. Nếu xuất lại, cần đóng gói thành một file độc lập và kiểm tra khi nhúng trong Teams. Bản cũ từng lỗi SecurityError khi gọi history.pushState trong iframe có origin null.
- Khi người dùng hỏi lý do, giải thích nguyên nhân trước. Không mặc định câu hỏi là yêu cầu thay đổi cả luồng.

## Bản đồ mã nguồn

| File | Nội dung cần tìm |
| --- | --- |
| [index.html](index.html) | Khung điện thoại và thứ tự nạp script dùng chung phạm vi toàn cục |
| [src/core.js](src/core.js) | Điều hướng, bottom sheet, định dạng, chuyển màn, so sánh sản phẩm và FAQ |
| [src/products.js](src/products.js) | Hai tab, card, danh sách tài khoản, anFee và ngưỡng An Tâm |
| [src/nhu-y.js](src/nhu-y.js) | Như Ý, Ultra, nhập tiền, kỳ hạn, lịch, baseRate và forecastNy |
| [src/an-tam.js](src/an-tam.js) | anPlan, anQuote, quyền lợi bảo hiểm, ví dụ và lịch An Tâm |
| [src/calculator.js](src/calculator.js) | Giao diện tính lãi, chỉnh giả định, điều kiện Ultra |
| [src/accounts.js](src/accounts.js) | Chi tiết lãi, xác nhận chung, quản lý mục tiêu và đặt lịch Như Ý |
| [src/main.js](src/main.js) | Mở danh sách hoặc đi thẳng vào công cụ tính lãi |
| [src/styles.css](src/styles.css) | Giao diện, responsive, giao diện tối của công cụ tính lãi |

## Quy ước xuyên suốt

- Tiền theo mẫu **VND 10,000,000**. Dùng money hoặc vndNumber phù hợp với vị trí. Lãi suất theo mẫu **8,0%/năm**, **5,35%/năm**. Phần ưu đãi viết **+1,8%**. Ưu tiên câu ngắn, dễ đọc lướt, nhất quán giữa các màn.
- Mở màn mới bằng hiệu ứng trượt từ phải sang. Khi quay lại, màn hiện tại trượt về bên phải. Dùng bottom sheet cho giải thích và xác nhận ngắn.
- Không tự thêm hộp nền xanh, khối nền đen, tiêu đề lặp hoặc khoảng trống để ép hai bên thẳng hàng. Hiện lỗi ngay dưới trường nhập bằng chữ đỏ. Tránh tự bôi xanh toàn bộ số khi chạm vào ô tiền.
- Dùng từ “Các khoản gửi…” để nói rõ mỗi lần gửi có lãi suất riêng. Một tháng có thể có nhiều lần gửi. Không diễn đạt theo cách khiến người dùng nghĩ toàn bộ số dư bị đổi lãi khi qua một mốc thời gian.

## 1. Khám phá sản phẩm

- Tab đầu mặc định **Tiết kiệm truyền thống** gồm Chứng chỉ tiền gửi Bảo Lộc, Phát Lộc Online, Rút gốc linh hoạt. Đã bỏ tên “Gửi một lần” vì dễ hiểu thành chỉ được mở một sản phẩm.
- Tab **Tiết kiệm gửi góp** gồm Tích luỹ Như Ý và Tích luỹ An Tâm. Ultra là chế độ bên trong Như Ý.
- Bảo Lộc và Như Ý dùng card nổi bật có nhãn Khuyến nghị và nút Khám phá. Minh hoạ Bảo Lộc hiện dựng bằng CSS. Các sản phẩm truyền thống chưa có luồng mở chi tiết trong bản thử.
- Menu bản thử chỉ cần hành động “Bắt đầu lại”.

## 2. Như Ý và Như Ý Ultra

Trang Như Ý nền vàng, bật Ultra chuyển nền tím. Công tắc và nút Bắt đầu ngay rộng bằng vùng nội dung. Ghi rõ lợi ích lãi đến 8,0%/năm và cam kết từ VND 5,000,000/tháng trong 24 tháng. Bật công tắc chỉ để xem chế độ.

Ngay dưới “So sánh hai chế độ tích lũy” là nút Công cụ tính lãi. Hai card so sánh chỉ cung cấp thông tin. Đã bỏ radio, viền chọn, khối góp bù màu xanh và câu “Lãi suất minh họa trong bản thử.” Như Ý ghi “Tuỳ thuộc kỳ hạn”. Giữ các hướng dẫn gửi góp, đổi số tiền mục tiêu và cách tính lãi trong phần tìm hiểu thêm.

### Cách tính lãi

- Như Ý cho phép góp linh hoạt từ kỳ hạn 3 tháng. Mã hiện tính theo kỳ hạn gốc, điều chỉnh còn 4,55%/năm cho khoản có thời gian gửi dưới 180 ngày. Xem điểm cần xác nhận ở cuối file về lãi suất tối đa.
- Ultra áp dụng **8,0%/năm** đến đáo hạn cho từng khoản gửi trong 6 tháng đầu nếu đáp ứng cam kết. Từ tháng thứ 7, từng khoản mới được chốt theo lãi suất tiết kiệm 12 tháng tại ngày gửi cộng 1,8%. Không tính lại các khoản cũ theo mức mới.
- Ví dụ mức tham chiếu 5,2%/năm cho ra 7,0%/năm. Đây là giả định cho các khoản tương lai, không phải mức cam kết. Không cộng 1,8% lần thứ hai.

### Mở và quản lý Ultra

1. Bỏ bước chọn loại mục tiêu. Ultra đi thẳng vào “Mỗi tháng, tôi có thể góp”. Quay lại về trang sản phẩm. Không còn nhánh nhập số tiền mục tiêu khi mở Ultra.
2. Góp tối thiểu trong 24 tháng tương ứng VND 120,000,000. Khoản gửi đầu tiên tối thiểu VND 5,000,000. Thấp hơn ngưỡng mới hiện lỗi đỏ. Không hiện khối giải thích màu xanh lúc chưa nhập.
3. Kỳ hạn 24, 36, 48 hoặc 60 tháng. Nhánh góp mỗi tháng dùng “Tôi muốn tích luỹ trong ...”.  Mỗi card có ngày kết thúc và hai gạch đầu dòng về lãi suất dưới “Các khoản gửi”. Giữ link “Chi tiết lãi suất tôi sẽ nhận được là bao nhiêu?”.
4. Khi tính mức góp còn lại theo mục tiêu, trừ khoản đầu rồi chia cho số tháng còn lại, làm tròn lên và áp dụng mức sàn. Góp trước nhiều hơn có thể không làm giảm mức tối thiểu để duy trì Ultra. Dùng tiêu đề “Để duy trì lãi suất Ultra, bạn cần tiết kiệm tối thiểu”.
5. Màn tổng kết có ảnh, tên, mục tiêu, “Số tiền cần đạt”, khoản đầu tiên, thời gian, ngày hiệu lực và kết thúc, lãi suất, tài khoản nguồn và phương thức đáo hạn. Bấm Sửa rồi lưu phải quay thẳng về tổng kết. Nhãn nút là “Xác nhận”.
6. Sau khi mở mới mời đặt lịch. Như Ý có chọn ngày, tần suất ngày/tuần/tháng, số tiền, tài khoản nguồn, xác nhận và báo thành công.

### Giữ chuỗi

Cam kết tối thiểu VND 5,000,000 mỗi tháng trong 24 tháng đầu. Có 3 lượt giữ chuỗi. Mỗi tháng thiếu dùng một lượt. Bù đủ tháng nào hoàn một lượt tháng đó. Hiện số cần góp tiếp theo gồm mức tháng mới và phần thiếu thực tế. Tiền bù ưu tiên khoản thiếu cũ nhất. Tiền vượt cam kết không chuyển sang tháng sau. Theo mô hình đã trao đổi, quá hạn bù 3 tháng thì không thể khôi phục ưu đãi Ultra.

Giải thích cơ chế từ sớm. Trên màn quản lý, giữ hình minh hoạ, tiến độ và số tiền đã tiết kiệm ở đầu, sau đó mới đến phần giữ chuỗi. Đã yêu cầu bỏ nút mô phỏng sang tháng sau và khối chỉ ước tính lãi của 6 tháng đầu.

## 3. Công cụ tính lãi

- Là trang riêng. Mở với `?style=app` để có nền tối và nút Mở ngay. Mở trực tiếp index.html không kèm tham số sẽ thấy bản sáng.
- Nhập số tiền mỗi tháng bằng bàn phím số, chọn kỳ hạn bằng slider. Số nhập và kỳ hạn màu xanh. Bỏ các nút kỳ hạn nhanh, nhãn 3/60 tháng hai đầu và dòng tổng gốc dự kiến ở trên.
- So sánh **lãi ước tính cả kỳ** và **tổng gốc và lãi** trên cùng lịch góp. Đã loại phương án chỉ tính 6 khoản đầu của Ultra vì gây so sánh sai. Công cụ giả định góp cùng ngày mỗi tháng, tính lãi đơn từng khoản theo số ngày thực gửi/365 rồi cộng lại.
- Ultra cần đồng thời từ VND 5,000,000/tháng và từ 24 tháng. Nếu thiếu điều kiện, nêu rõ lý do. Badge ngôi sao xanh “Khuyến nghị” nằm ở Ultra khi đủ điều kiện, còn lại ở Như Ý.
- Giải thích ngay trước kết quả rằng mức từ tháng 7 là giả định. Mặc định 7,0%/năm đã gồm ưu đãi. Bấm mức này để sửa. Trường trong chi tiết phải đồng bộ và cao hơn mức tối đa của Như Ý.
- Một khung hai cột, đường dọc xuyên qua hàng Mở ngay. Một nút “Chi tiết lãi suất” chung dưới hai nút mở. Khi bung, chi tiết hiện phía trên nút mở và đẩy cả hàng nút xuống. Chỉ hiện đường ngang từng bên khi bung. Dùng mốc ngày cụ thể cho cả hai cột. “Xem cách tính lãi” mở bottom sheet.

## 4. Tích luỹ An Tâm

- Trang sản phẩm nhấn mạnh hỗ trợ góp tối đa 3 tháng khi mất việc do cắt giảm nhân sự. Không cần dải ba chỉ số dưới hero. Nút Bắt đầu ngay mở luồng toàn màn hình như Như Ý. Không dùng sheet thử lập kế hoạch cũ.
- An Tâm mở thẳng màn “Mỗi tháng, tôi có thể góp” như Ultra. Quay lại về trang sản phẩm. Mức góp cố định từ VND 5,000,000/tháng tại thời điểm mở. Các kỳ hạn và cách trình bày lãi suất giống Ultra. Không áp dụng giữ chuỗi. Bỏ lỡ kỳ góp không làm giảm lãi của khoản đã gửi.
- Tính số tiền cần đạt sau phí từ mức góp mỗi tháng và kỳ hạn đã chọn. Không cộng lãi dự kiến vào gốc.

### Phí và quyền lợi

Phí mỗi năm ước tính bằng mức góp tháng × 12 × 1,29%, làm tròn đến VND 10,000 gần nhất. Tự động trích từ khoản góp đầu tiên và mỗi 12 tháng sau đó. Phí nằm trong số tiền góp.

| Ví dụ góp VND 5,000,000/tháng trong 24 tháng | Số tiền |
| --- | ---: |
| Phí mỗi năm | VND 770,000 |
| Gốc thực gửi ở tháng 1 và 13, mỗi tháng | VND 4,230,000 |
| Tổng phí hai năm | VND 1,540,000 |
| Số tiền cần đạt sau phí, chưa tính lãi | VND 118,460,000 |
| Hỗ trợ tối đa nếu được duyệt đủ 3 tháng | VND 15,000,000 |

- Trên tổng kết, giữ “Khoản tiền gửi đầu tiên” bằng toàn bộ mức đăng ký. Đã bỏ chú thích dấu sao và dòng trừ tổng phí khỏi nhóm mục tiêu. Dưới “Lãi suất áp dụng” có phần **Bảo hiểm hỗ trợ khi mất việc** riêng, nêu phí mỗi năm, thời điểm trích và quyền lợi. Icon dấu hỏi bên cạnh tiêu đề giải thích điều kiện. “Chi tiết phí bảo hiểm” và “Xem ví dụ” mở bottom sheet.
- Ví dụ mới nhất minh hoạ 12 tháng đầu. Tháng 1–2 tự góp, tháng 3 mất việc và nộp hồ sơ, tháng 4–5 chỉ ghi “Hồ sơ đang được xem xét.”, tháng 6–8 bảo hiểm góp thay đúng mức đăng ký nếu được duyệt, tháng 9–12 tiếp tục tự góp. Thời gian xét tối đa 2 tháng chỉ nêu trong phần giải thích. Mỗi tháng cần gửi giấy tờ hưởng trợ cấp thất nghiệp của BHXH để nhận hỗ trợ.
- Xác nhận mở dùng chung confirmGoal với Như Ý, thay tiêu đề thành “Tạo mục tiêu tiết kiệm An Tâm”. Không đặt công tắc gửi tự động trên tổng kết. Sau khi mở mới chọn Đặt lịch ngay hoặc Để sau.

## 5. Những điểm chưa chốt

1. **Lãi tối đa Như Ý.** Người dùng muốn hiển thị 5,35%/năm. Card so sánh lấy kỳ hạn 24 tháng cho ra 5,35%, nhưng baseRate còn 6,05% ở 6–11 tháng và 6,25% ở 12 tháng theo bảng từng gửi. maxNyRate vì thế là 6,25%. Card khám phá Như Ý còn dùng giá trị mặc định 7,5%. Cần xác nhận bảng chuẩn trước khi chỉnh đồng loạt.
2. **Đặt lịch An Tâm.** Người dùng đã hỏi vì sao khác Như Ý. Hiện An Tâm chọn ngày trong tháng kế tiếp rồi xác nhận trực tiếp, giữ mức góp và tần suất tháng cố định. Mới giải thích lý do, chưa chốt cách đồng bộ các bước sau khi nhấn Đặt lịch ngay.
3. **Giao diện công cụ tính lãi.** Người dùng từng hỏi vì sao nền trắng. Preview trong VS Code dùng style=app. Chưa có quyết định bỏ hẳn bản sáng.
4. **Kiểm tra khi sửa tiếp.** Thử cả hai tab, nhập mức góp Ultra và An Tâm, Sửa và quay lại, điều kiện dưới/đúng ngưỡng, phí tháng 1/13, hai vị trí sửa lãi giả định và Để sau/Đặt lịch ngay. Kiểm tra cú pháp không thay thế thao tác thực tế.

## 6. Tham chiếu thiết kế người dùng đã gửi

- [Danh sách sản phẩm](https://www.figma.com/design/hAmN05ynMsXP6qVM3RBF4D/X-vbe-code?node-id=106-6431) · [Card Bảo Lộc](https://www.figma.com/design/hAmN05ynMsXP6qVM3RBF4D/X-vbe-code?node-id=117-6856)
- [Cách tính lãi](https://www.figma.com/design/hAmN05ynMsXP6qVM3RBF4D/X-vbe-code?node-id=56-3074) · [Công cụ tính thử](https://www.figma.com/design/hAmN05ynMsXP6qVM3RBF4D/X-vbe-code?node-id=88-5505)
- [Hướng dẫn gửi góp](https://www.figma.com/design/hAmN05ynMsXP6qVM3RBF4D/X-vbe-code?node-id=61-3081) · [Hướng dẫn đổi số tiền mục tiêu](https://www.figma.com/design/hAmN05ynMsXP6qVM3RBF4D/X-vbe-code?node-id=61-3084)
- [Sửa mục tiêu](https://www.figma.com/design/hAmN05ynMsXP6qVM3RBF4D/X-vbe-code?node-id=95-5680) · [Sửa tên](https://www.figma.com/design/hAmN05ynMsXP6qVM3RBF4D/X-vbe-code?node-id=95-5688)
- [Phương thức đáo hạn](https://www.figma.com/design/hAmN05ynMsXP6qVM3RBF4D/X-vbe-code?node-id=63-4452) · [Thay đổi phương thức](https://www.figma.com/design/hAmN05ynMsXP6qVM3RBF4D/X-vbe-code?node-id=95-5697) · [Xác nhận mở](https://www.figma.com/design/hAmN05ynMsXP6qVM3RBF4D/X-vbe-code?node-id=61-3119)
- [Trao đổi riêng về tên sản phẩm bảo hiểm](codex://threads/01a2bf93-c84e-7161-b5cd-994b257ad45c) chỉ là liên kết tham khảo. Nội dung cuộc trao đổi riêng không được nhập vào file này.
