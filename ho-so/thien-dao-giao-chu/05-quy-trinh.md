# Quy trình viết và quy tắc cố định (TDGC)

## Kỹ thuật mỗi chương
- **File chương:** `public/data/content/thien-dao-giao-chu/chuong-N.txt`, UTF-8, **CRLF**, các đoạn cách nhau một dòng trống.
  - Dòng đầu: `Chương N: Tên`.
  - Lời thoại mở đầu bằng `– `.
  - Đổi cảnh bằng `***`.
  - Kết chương bằng **Tuyết Yên bút ký, trang thứ …** (Mai chỉ ghi những gì nàng biết).
- **Độ dài:** khoảng 1.900–2.600 chữ.
- **Sau khi viết:**
  - Kiểm `grep -c "[Cc]on bé\|cô bé"`.
  - Đổi sang CRLF: `perl -pi -e 's/\r?\n/\r\n/'`.
  - Kiểm `wc -w`.
- **Kiểm giọng kiếm hiệp — chạy trên TOÀN TRUYỆN sau mỗi đợt, không chỉ trên chương mới.** Kết quả phải là 0, trừ các ngoại lệ đã ghi ở mục "Quy tắc văn phong":
  ```
  perl -CSD -Mutf8 -ne 'print "$ARGV:$.: $&\n" while /(?<!\p{L})(?<!tuyên )(?<!công )(?:tôi|cậu|bố|anh ấy|anh ta|em trai|em gái|anh em|chị em|chị ấy|cô ấy|cô ta|cô bé|gian chái|đại tẩu|mẹ hắn|mẹ nàng|em gái hắn)(?!\p{L})/g; close ARGV if eof' chuong-*.txt
  ```
  Gọi trống họ: trong lời kể (dòng không mở bằng `– `) và câu dẫn thoại, tìm `Mai`, `Tô`, `Tạ`, `Lý`, `Đào`, `Thẩm` đứng một mình, không kèm tên hay chức danh.
- **Đăng ký vào `public/data/stories-full.json`** (truyện id 81): chèn sau chương N−1, khớp theo tiêu đề. Sao lưu trước khi sửa. Kiểm JSON bằng `perl -MJSON::PP`.
- **Cập nhật `04-theo-doi.md`:**
  - Thêm dòng bảng `| N | … |`.
  - Thêm bullet theo từng đợt 5 chương.
  - Thêm "kiểu mở chương" `  - chN: …` (đặt trước cụm "Chưa dùng:").
- **Cứ 5 chương rà lỗi một lần:** đối chiếu chương cũ về ngày tháng, tên, tuổi, ai biết gì.
- **Cứ 5 chương đếm tỉ lệ tình cảm** (user nhắc 28/12/2026): ít nhất 2/5 chương lấy tình cảm, gia đình làm trục chính, và chương nào cũng có một cảnh riêng tư thật (xem 03-dan-y, "Tình cảm phải thành trục"). Thiếu thì đợt sau phải bù trước khi viết tiếp tuyến đánh nhau, âm mưu. Ghi kết quả đếm vào bullet đợt ở 04-theo-doi.
  - **Bù tình cảm cho chương đã viết** (user chốt 31/12/2026): chèn cảnh vào chương sẵn có, **không chèn chương mới, không đánh số lại**; chương được phép dài tới gấp đôi (~4.500 chữ). Cảnh chèn phải là cảnh riêng tư thật, gắn với tình tiết sẵn có (lời hứa, đồ vật, câu trong sổ), không mâu thuẫn chương sau.

## Quy tắc văn phong
- **Phụ nữ chưa thân:**
  - Trong lời thoại gọi "cô nương"; lời kể dùng "nàng".
  - Con gái nhỏ nhà tử tế là "tiểu cô nương"; nha hoàn là "tiểu nha đầu".
  - **Không bao giờ dùng "cô bé".** "Con bé" chỉ được dùng trong lời của người lớn bình dân nói về trẻ nghèo.
- **Không dùng từ "gian chái".** Không dùng từ hiện đại (phút, giây, đường ray…).
- **Không dùng "cảm ơn", "cám ơn"** (user chốt 28/12/2026). Thay bằng "đa tạ"; khi cần danh từ thì dùng "lời đa tạ". Áp cho mọi tầng lớp.
- **Không tách câu vụn.** Lời kể không để quá 2 câu cụt (≤3 chữ) liền nhau. Hãy nối bằng dấu phẩy hoặc liên từ. Câu cụt chỉ dùng cho câu chốt, cho lệnh, cho nhịp đếm, hoặc câu mở cảnh.
- **Không tách một lượt thoại liền ý bằng lời dẫn ở giữa** (user chốt 29/12/2026). Sai: "– Chỉ đứt rồi. – Nàng nói. – Hôm ấy ta bóp mạnh quá." Đúng: "– Chỉ đứt rồi. Hôm ấy ta bóp mạnh quá. – Nàng nói." Nếu rõ người nói thì bỏ hẳn lời dẫn.
  - Chỉ tách khi giữa hai vế có **hành động hay quãng ngừng thật**. Khi ấy gấp vào lời dẫn: "– … – Nàng nói, rồi nhìn con ngựa. – …". Không viết "– Nàng nói. – Nàng dừng. – …".
  - Lượt thoại rất dài (trên khoảng 45 chữ) được tách một lần để lấy hơi.
  - Mục tiêu: dòng thoại có lời dẫn chen giữa chiếm dưới 10%. Đếm bằng `grep -cP "^– .+? – [^–]{1,40}? (nói|hỏi|đáp|bảo)[^–]{0,30}\. – "` so với `grep -c "^– "`.
  - Đã rà toàn truyện ngày 29/12/2026 bằng script `merge.pl`: gộp 4.893 dòng (ch1–394 và nháp 395–397). Còn 1.466/15.166 dòng (9,7%) là lượt dài hoặc có hành động thật.
- **Gọi tên, không gọi trống họ (lời kể và câu dẫn thoại).** Mai Tuyết Yên → "Tuyết Yên"; Tô Mộ Vân → "Mộ Vân"; Tạ Vô Cấu, Lý Văn Chính, Đào Văn Hựu, Thẩm Tri Viễn → gọi đủ họ tên; "Thôi tiên sinh". Dạng có chức danh vẫn được: "ông Nghiêm", "Kỷ lão", "Phùng lão", "lão Tôn", "Kinh lược sứ Tiêu", "quản sự Giản". **Trong lời thoại và thư từ** thì giữ cách người nói tự gọi: Mộ Vân gọi Tuyết Yên là "Mai" (chi tiết từ ch231/261); thư của Mộ Vân ký "Mai"/"Tô". Cẩn thận chữ "Mai" đầu câu nghĩa là *ngày mai* ("Mai ta đi", "Mai là rằm").
- **Xưng hô quý tộc, võ lâm theo lối kiếm hiệp.** Không dùng "mẹ hắn", "em gái hắn", "bố", "ông nội", "bà nội" cho nhà họ Diệp, Mai, Tô, quan lại. Thay bằng: lời kể "mẫu thân hắn", "muội muội hắn", "tổ phụ", "tổ mẫu". DT và Tuyết Yên gọi "mẫu thân". Mẫu thân tự xưng "nương". Ngưng nhi gọi "nương". Tổ mẫu tự xưng "ta" (không "bà"). Phạm Đức Lân gọi mẹ mình là "gia mẫu". Mộ Vân: "vò rượu của mẫu thân", "điệu của mẫu thân". **Dân thường** (Cát, Hồ Sinh, Mạnh Thất, bà bán chè, làng muối, lò vôi…) vẫn nói "mẹ", "cha", "ông nội"; không dùng "bố".
- **Không gọi "cô".** Diệp Thần gọi Tô và Mai là "cô nương"; nhắc tới người khác thì "nàng ấy", "nàng ta"; lời kể gọi thị nữ là "nàng". Chỉ dân thường, trẻ con mới nói "cô" (biệt danh "cô dạy thở" ở làng muối giữ nguyên). "Ni cô" giữ nguyên. Mai là vợ *nhị* ca nên Ngưng nhi gọi "nhị tẩu" (ch72 có câu đùa "đại tẩu" thì DT sửa ngay, giữ).
- **Dân thường cũng nói giọng kiếm hiệp.** Không dùng "tôi", "cậu", "anh ấy", "chị ấy", "bố".
- **Anh em, chị em theo lối kiếm hiệp (mọi tầng lớp).** Không dùng "em", "em trai", "em gái", "anh", "anh ta", "anh em", "chị em", "em ruột", "anh họ".
  - Thay bằng: "đệ đệ", "muội muội" ("tiểu muội"), "huynh đệ", "tỷ muội", "bào đệ", "biểu huynh", "huynh trưởng".
  - Diệp Hạo gọi Diệp Thần là "đệ", tự xưng "huynh"; nhắc với người ngoài thì "đệ đệ ta". Lời kể gọi Diệp Hạo là "y", không gọi "anh".
  - Lời kể gọi đàn ông thường dân là "y" (không gọi "anh ta"). Ở làng Quân Sơn, "anh Tư" đổi thành "Tư ca", "anh Thủy" thành "Thủy ca". Diệp Thần gọi dân thường là "ngươi".
  - Giữ nguyên: "con em thế gia", "Nguyên Anh", "thạch anh".
  - Tự xưng: dân thường xưng "ta". Khi nói với quan hay quý tộc, đàn ông xưng "tiểu nhân", bà già xưng "lão thân". Vợ nói với chồng, hoặc phu nhân nói khiêm, xưng "thiếp".
  - Gọi Diệp Thần: "công tử", "nhị công tử", "quan".
  - Nhắc tới người vắng mặt: "y", "huynh ấy", "nàng ấy".
  - Tổ mẫu nhắc chồng đã mất: "tiên phu".
  - Được giữ: "mẹ", "cha", "ông nội" của dân thường; động từ "tôi thép"; câu đồng dao ở ch15.
- **Diệp Thần trêu khô:** mỗi chương có phụ nữ thì có ít nhất một câu Diệp Thần trêu.
  - Sổ của Mai chỉ đếm câu trêu Mai, kể cả câu viết trong thư.
- **Quy tắc nguồn tin:** nhân vật chỉ được nói điều mình thấy, được kể (phải có người kể), hoặc suy ra (đánh dấu bằng "hẳn", "nếu … đoán không sai").
- **Xưng hô:**
  - DT gọi Mai là "phu nhân"; Mai gọi DT là "ngươi", khi nghiêm thì "phu quân"; trong bút ký Mai viết "phu quân".
  - DT gọi Tô là "Tô cô nương".
  - Ngưng nhi gọi Mai là "nhị tẩu", gọi Tô là "Tô tỷ tỷ", gọi DT là "nhị ca", tự xưng "muội".
  - DT gọi tổ mẫu là "tổ mẫu", tự xưng "con"/"tôn nhi". Diệp Chiến gọi DT là "Thần nhi".
  - DT gọi Diệp Hạo là "đại ca"/"huynh", tự xưng "đệ". Đoan Hòa gọi "Mai tỷ tỷ", "Diệp nhị ca".
  - Tạ tự xưng "lão phu", gọi DT là "hiệu thư"; DT gọi Tạ là "thiếu giám".
  - Vua xưng "trẫm"/"khanh". Tôn Dịch gọi DT là "thằng béo".
- **Trận đánh lớn:** mỗi trận phải có địa hình, binh số hai bên, kế sách, một điểm lật thế, và thương vong thật (kể cả người của mình). Nam chính không một mình giết vạn người.
- **Tình cảm và song tu:** chỉ tả ở mức cảm xúc.


## Lỗi văn phong đã gặp (rà 28/12/2026) và nguyên nhân
Từ đầu truyện đã quy ước viết theo lối kiếm hiệp. Dù vậy, khi rà toàn truyện ch1–264 vẫn thấy những lỗi sau:

| Lỗi | Số chỗ | Ví dụ |
|---|---|---|
| Gọi trống họ trong lời kể | ≈2.840 | "Tô im lặng một lúc", "Mai nói.", "Tạ nhìn" |
| "mẹ", "ông nội", "bà nội" trong nhà quý tộc | ≈250 dòng | "Giữ mẹ hắn, tổ mẫu hắn, em gái hắn" (ch101) |
| "tôi" của dân thường | 78 dòng | |
| "cậu" | ≈60 | |
| "cô" làm đại từ | ≈70 dòng | "Cô cầm đồng tiền… ta biết cô đã tới chỗ hẹn" (ch32) |
| "đại tẩu" thay vì "nhị tẩu" | 4 chương | ch3, 9, 15, 23 |
| "gian chái" (đã cấm từ trước) | 6 chương | ch4–9 |
| Lặt vặt | | "anh ấy", "chị ấy", "bố"; tổ mẫu tự xưng "bà" |

**Rà Q4 (ch265–354), ngày 28/12/2026:** lệnh kiểm toàn truyện ra 0 lỗi, trừ "tôi thép" và câu đồng dao ch15. Bộ lọc cũ không bắt được các lỗi sau, phải sửa tay:
- **"đại tẩu" thay vì "nhị tẩu"** trong thư Ngưng nhi (ch344, 3 chỗ). "Tiểu muội Linh Lung" sửa thành "Triệu tỷ tỷ", vì Linh Lung lớn tuổi hơn.
- **Mẫu thân tự xưng "ta"** (ch352, 354). Đúng là: nói với con, dâu thì xưng "nương" và gọi "Yên nhi", "Vân nhi"; nói với Diệp Chiến thì xưng "thiếp".
- **Diệp Hạo xưng "ta" với Diệp Thần** (ch344, 352). Đúng là "huynh".
- **Tổ mẫu gọi chồng là "tổ phụ con", "ông ấy"** (ch351, 352). Đúng là "tiên phu". Diệp Chiến nhắc cha mình thì nói "phụ thân ta".
- **Dân thường nói "mẫu thân"**: bà bán chè, người chân thọt (ch350), Hốt Ca (ch326), A Tát (ch327); lời kể "mẫu thân y", "mẫu thân A Tát" (ch324, 327). Đúng là "mẹ".
- **"con bé" trong lời Tuyết Yên** (ch332, 333). Sửa thành "đứa nhỏ".
- Bổ sung vào danh sách cần grep: `nương|thiếp` (xưng hô của mẫu thân), `Diệp Hạo nói` (xem Diệp Hạo có xưng "ta" không), `mẫu thân` (xem người nói có phải dân thường không), `con bé`.

**Rà toàn truyện sau Q5, ngày 29/12/2026:**
- Xưng hô: còn sót "Em gái ngươi" (ch386), "chị bếp" (ch102 → "thím bếp"), "mẹ chồng" trong nhà quan (ch93, ch98 → "nhà chồng", "lão phu nhân nhà ngươi"). Gọi trống họ: "Mai không quên" (ch151), "nói với Lý" (ch214).
- **Câu vụn dồn ở Q5:** 73 dòng có từ 3 câu cụt liền nhau, trong khi Q1, Q3, Q4 cộng lại chỉ có 29. Đã nối 69 dòng. Chỉ giữ nhịp đếm ("Một. Hai. Ba."), lời khắc mộ, nguyên văn lệnh và dòng đầu bút ký. Nguyên nhân: mỗi đợt chỉ chạy `cut.pl` trên chương mới và coi "câu ngắn chấp nhận được" là đạt, nên lỗi tích dần.
- **"rất lâu" lặp:** Q5 dùng 12,8 lần mỗi vạn chữ (Q4 là 6,7), phần lớn thành công thức "nhìn hắn rất lâu.", "không nói gì rất lâu.". Mỗi chương giữ lần đầu; từ lần thứ hai đổi thành "hồi lâu", "một lúc lâu", "hồi lâu không nói gì" (158 chỗ). Từ nay mỗi chương dùng "rất lâu" tối đa 1–2 lần.
- **Xưng hô giữa hai anh em:** 27 lượt thoại từ ch7 tới ch420 còn để Diệp Hạo xưng "ta" (ch258 còn gọi Diệp Thần là "ngươi"), và Diệp Thần xưng "ta" với "đại ca". Đã đổi hết thành "huynh"/"đệ". Diệp Hạo nói với tổ mẫu thì xưng "con" (ch40). Mẫu thân nói với dâu thì xưng "nương" (ch361, ch363). Giữ "ta" khi Diệp Hạo nói với đệ muội hay người ngoài, và giữ "đệ đệ ta" khi nhắc với người khác.
- Chạy `cut.pl` trên toàn truyện sau mỗi đợt, giống lệnh kiểm giọng.

**Rà Q7 (30/12/2026):**
- **Linh Lung gọi vua Tống là "phụ hoàng"** (ch546, 548, 555, 570, 578) và người Hạ gọi nàng "công chúa Tống" (ch561, 567, 568, 573, 574, 575). Sai: LL là **quận chúa, con một thân vương**. Đã sửa: vua Tống là "quan gia", cha nàng là "phụ vương", người ngoài gọi "quận chúa". Grep `phụ hoàng` và `công chúa Tống` mỗi khi LL có mặt.
- **ch523:** lời kể gọi trống "Mai" (4 dòng) và DT xưng "ta" với mẫu thân. Đã sửa thành "Tuyết Yên" và "con". Cách soát: tìm `Mai` đứng một mình trong dòng không mở bằng `– `, loại "Mai tỷ", "Mai Tuyết Yên", "phu nhân họ Mai", và "Mai" nghĩa ngày mai.
- **"đại tẩu" từ Q7 là đúng** khi gọi Phùng Thanh Trúc (vợ Diệp Hạo). Lệnh kiểm giọng sẽ báo ch602–604, đó là ngoại lệ hợp lệ. Mai vẫn là "nhị tẩu".

**Nguyên nhân:**
1. **Quy ước "kiếm hiệp" chỉ được ghi thành vài quy tắc lẻ** (cô nương, cô bé, gian chái, xưng hô một số cặp nhân vật), không có danh sách đầy đủ. Ở chỗ không có quy tắc, người viết trượt về giọng văn xuôi Việt hiện đại: "mẹ hắn", "tôi", "cậu", "ông nội".
2. **Các đợt rà trước chỉ kiểm theo danh mục đã có** (ngày tháng, tuổi, nguồn tin, xưng hô vài cặp, lặp từ, câu cụt) và chỉ trên 5 chương vừa viết. Không ai quét lại toàn truyện. Vì vậy quy tắc ra đời sau không được áp ngược: "gian chái" đã cấm nhưng ch4–9 vẫn còn.
3. **Hồ sơ viết tắt "Mai", "Tô", "Tạ"**, và cách viết tắt này lọt vào lời kể. Lặp lại hàng nghìn lần nên nó thành "giọng của truyện", và người rà không coi đó là lỗi.
4. **Rà bằng mắt từng chương không bắt được lỗi hệ thống.** Chỉ khi grep cả truyện mới thấy quy mô (riêng "mẹ" đã ≈250 dòng).

**Cách chặn:** chạy lệnh "Kiểm giọng kiếm hiệp" trên toàn truyện sau mỗi đợt viết hay rà. Mỗi khi đặt quy tắc mới thì quét ngược toàn truyện ngay. Lời kể luôn dùng tên (Tuyết Yên, Mộ Vân, Tạ Vô Cấu) dù hồ sơ có viết tắt.

**Diệp Thần bị động (user đọc tới ch75, 30/12/2026):** "nhân vật chính đang bị người khác bắt đi theo, lúc nào cũng có âm mưu đợi hắn đi vào giải cứu, không có chủ động". Gốc lỗi: mỗi đợt ở Q1 khép bằng một cái hẹn **do kẻ địch đặt** (rằm tháng Năm, rằm tháng Bảy, rằm tháng Tám), còn mục tiêu riêng của DT (linh thạch, gia binh, tu luyện) chỉ chạy nền.
- **Đã sửa bước ngoặt** (bản gốc ở scratchpad `bak-chudong/`):
  - ch4: thêm ba việc DT tự đặt.
  - ch55, 57, 58, 59: lịch Chi Lăng là mồi do DT soạn trong lá thư bảy dòng.
  - ch61: Mai Thái phó, theo thư DT gửi từ đêm rằm, xin xét án ngày Trung thu.
  - ch67, 71: DT không che giếng, để Thôi tới đúng đêm hắn chọn, và tính trước việc lấy linh khí lên LK7.
  - ch74, 75: DT tự đoán ra người bán danh sách, tự đòi vào ngục, ra giá trước; sáu chỗ còn lại dùng làm mồi.
- **Sửa tiếp Q4–Q6** (bản gốc ở scratchpad `bak-chudong2/`):
  - **Q4 ch321:** câu "không đánh; muốn chặn người đi qua thì phải có chỗ cho họ dừng, có trước khi họ tới" là của DT. Bá: "Ngươi nói hộ ta rồi." HN vẫn tự nghĩ ra cách làm (ba mươi người đi trước).
  - **Q4 ch333:** DT chọn giờ và chỗ Bắc viện qua sông (sáng mùng 5, giờ Mão, phía đông Mộc Diệp), không phải Tiêu Hãn báo. Tiêu Hãn: "Ta qua chỗ ngươi chọn."
  - **Q5:** không sửa. DT đã tự chọn bãi cuội Lang Hà (ch403) và chọn ngày bằng việc mở Thạch Môn (ch412: "Là chọn ngày họ qua", "Vậy mùng năm").
  - **Q6 ch500–502:** DT xin Đa Đạc ngày mùng 1/9 để ghép với ngày Bố Khố định qua cửa ("hai việc một chỗ thì ta đứng được ở giữa"). DT đề ra việc dừng ở khe đá hỏi một câu; Đa Đạc chỉ chọn câu hỏi.
  - **Q2 ch171** (bản gốc `bak-chudong3/`): ba hôm trước DT xin rút người canh đồi Phai Lừa, để bên kia biết đồi trống: mồi cho Lục Chẩn ra trước. Diệp Chiến: "Y cắn rồi."
  - **Q7 ch559, 564:** ch559 thêm đoạn DT (đêm ở dịch quán) tự vạch kế: không phá kế Thừa Viễn, để ngày nhật thực tới nhưng cho hai bờ biết giờ sáng lại; cần ba người (Mộng Hà đọc bên Hạ, HN chuỗi bên Tống, LL lấy ngựa lúa làm cớ cho Vi); không bảo ai, chỉ đặt câu hỏi ở chỗ họ đi qua; đốt mảnh giấy ba tên. ch564 DT: "Chỗ ấy ta để trống, đợi nàng tự tới." Các nàng vẫn tự chọn; ch563 giữ nguyên.
- **Quy tắc từ nay:** mỗi đợt phải trả lời được hai câu: "DT muốn gì" và "DT ra tay trước ở đâu". Hạn chót, cái hẹn, cái bẫy nên do DT đặt. Khi kẻ địch đánh trước thì DT đã tính sẵn chỗ hở làm mồi. Không viết khuôn "địch bày mưu → DT phát hiện → DT vào cứu" hai đợt liền.

## Sổ đếm (cập nhật khi đổi)
Xem dòng cuối của bảng và bullet cuối trong `04-theo-doi.md`.
