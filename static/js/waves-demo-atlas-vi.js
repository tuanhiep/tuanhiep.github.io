(function () {
    "use strict";

    const stories = {
        "vol1:01": ["Lợn cưới áo mới", "Hai người, hai điều muốn khoe",
            [["Chiếc áo mới", "Người mặc áo đứng chờ một lời khen. Anh ta đã chuẩn bị cho một cuộc gặp chưa xảy ra."], ["Con lợn cưới", "Người đi tìm lợn cũng chen chuyện đám cưới vào lời hỏi. Cả hai đều có điều muốn người kia chú ý."], ["Câu đáp", "Một câu trả lời có thể rất ngắn. Việc anh ta nhắc đến chiếc áo mới khiến câu nói đổi mục đích."]],
            "Vì sao câu đáp gây cười?", ["Anh ta nhắc đến áo để được dịp khoe.", "Chiếc áo giúp anh nhận ra con lợn.", "Người hỏi vừa khen chiếc áo."], "Chiếc áo không giúp tìm lợn. Nó cho thấy người đáp quan tâm đến việc khoe mình hơn câu hỏi trước mắt."],
        "vol1:30": ["Thằng Bờm và phú ông", "Bờm đổi quạt lấy gì?",
            [["Cái quạt mo", "Cái quạt hữu ích với Bờm. Đó là điểm xuất phát để hiểu cuộc đổi chác."], ["Những món giá trị", "Phú ông đưa ra các món có vẻ đáng giá hơn. Mỗi lần từ chối lại khiến người nghe tò mò về điều Bờm thực sự muốn."], ["Nắm xôi", "Một món có thể dùng ngay kết thúc cuộc mặc cả. Quạt và xôi được cân bằng theo nhu cầu của Bờm."]],
            "Bờm dựa vào điều gì để chọn?", ["Điều mình thực sự cần lúc ấy.", "Giá tiền cao nhất.", "Thứ được đề nghị trước tiên."], "Bờm chọn theo nhu cầu của mình. Cái duyên nằm ở chỗ người đọc vừa nghe một loạt đề nghị tưởng như hấp dẫn hơn."],
        "vol1:39": ["Cầm sợi dây thừng", "Nhìn sang đầu dây bên kia",
            [["Sợi dây", "Người bị hỏi chỉ kể mình nhặt một sợi dây. Nếu dừng câu chuyện ở đó, lời giải thích nghe có vẻ vô hại."], ["Đầu dây còn lại", "Câu hỏi của quan buộc anh ta nói đến con vật buộc ở đầu kia. Đó là chi tiết làm thay đổi cách hiểu."], ["Lời thanh minh", "Anh ta tách người buộc dây khỏi người dắt dây. Người đọc có thể kiểm tra xem việc tách đó có làm mất đi hậu quả hay không."]],
            "Câu hỏi nào làm rõ lời thanh minh?", ["Đầu dây kia buộc vào đâu?", "Sợi dây làm bằng gì?", "Ai đứng gần cửa công đường?"], "Đầu dây còn lại cho thấy hành động đầy đủ. Chỉ kể một chi tiết đúng cũng có thể tạo ra một ấn tượng sai."],
        "vol1:41": ["Buôn vịt trời", "Lời hứa và đàn vịt",
            [["Đàn vịt", "Đàn vịt bay qua khiến người bán nảy ra một lời chào mời."], ["Lời hứa", "Giao dịch nghe hấp dẫn khi mọi người tưởng đàn vịt thuộc về người chào bán."], ["Khi cần giao hàng", "Điều đáng kiểm tra từ đầu là người bán có thể giao đàn vịt hay không. Lời nói tự tin không thay cho câu trả lời."]],
            "Điều nào người nghe nên kiểm tra trước?", ["Người bán có đàn vịt để giao không.", "Người bán nói nhanh hay chậm.", "Đàn vịt bay thành hàng hay không."], "Điểm mấu chốt là quyền sở hữu và khả năng giao hàng. Đàn vịt nhìn thấy được vẫn chưa phải là hàng của người bán."],
        "vol2:01": ["Thần Trụ Trời", "Dấu vết của cột chống trời",
            [["Trời còn thấp", "Truyện tưởng tượng một thế giới chưa có khoảng cách giữa mặt đất và bầu trời."], ["Dựng cột", "Cột làm hiện ra một khoảng không. Hãy hình dung cảnh ấy thay đổi thế nào khi cột cao dần."], ["Hạ cột", "Truyện dùng phần còn lại của chiếc cột để kể tiếp về núi, sông và vùng trũng. Một hình ảnh nối hai phần của chuyện sáng thế."]],
            "Cột chống trời nối những việc nào?", ["Tách trời đất và tạo hình mặt đất.", "Gọi mưa rồi làm mưa tạnh.", "Dựng làng rồi làm đường đi."], "Cột có hai vai trò. Nó mở khoảng cách giữa trời và đất, rồi các mảnh của nó đi vào cách truyện giải thích địa hình."],
        "vol2:02": ["Lạc Long Quân và Âu Cơ", "Hai đường đi, một nguồn gốc",
            [["Bọc trăm trứng", "Truyện cho những người con cùng một khởi đầu."], ["Lên núi, xuống biển", "Hai nhóm sống ở những nơi khác nhau. Truyện giữ cả sự khác biệt của nơi ở lẫn nguồn gốc chung."], ["Đồng bào", "Hình ảnh cùng một bọc giúp người nghe hình dung vì sao sống xa nhau vẫn có thể coi nhau là người cùng nguồn cội."]],
            "Chi tiết nào giữ sợi dây giữa hai nhóm?", ["Họ cùng sinh từ một bọc.", "Họ chọn sống ở một nơi.", "Họ có cùng một nghề."], "Bọc trăm trứng có trước cuộc chia đường. Nhờ vậy, câu chuyện kể về hai môi trường sống mà vẫn nói được về một nguồn chung."],
        "vol2:05": ["Sự tích bánh chưng, bánh dày", "Một hạt gạo, hai hình bánh",
            [["Cuộc tìm lễ vật", "Những người con của vua phải nghĩ xem thứ gì xứng đáng để dâng."], ["Lang Liêu chọn gạo", "Một nguyên liệu quen thuộc trở thành trung tâm của lễ vật. Hãy để ý cách truyện đặt cái thường ngày bên cạnh của quý."], ["Hai hình bánh", "Bánh vuông và bánh tròn làm cho hình ảnh đất và trời cầm được trong tay. Bữa ăn cũng trở thành một cách nhớ truyện."]],
            "Điều gì làm lễ vật của Lang Liêu nổi bật?", ["Gạo và hình bánh mang ý nghĩa gắn với đời sống.", "Đó là nguyên liệu khó tìm nhất.", "Lang Liêu đem về món đắt nhất."], "Truyện lựa chọn điều gần gũi và chăm chút cách làm. Hình bánh cho lễ vật thêm một lớp nghĩa."],
        "vol2:25": ["Tấm Cám", "Nhận ra Tấm qua những dấu vết",
            [["Cá bống", "Một chi tiết nhỏ cho thấy Tấm có thể gửi gắm tình cảm vào đâu trong đời sống hằng ngày."], ["Chiếc hài", "Chiếc hài là vật cụ thể giúp người khác nhận ra Tấm. Nó nối hai cảnh vốn cách xa nhau."], ["Những lần trở về", "Các hình ảnh sau đó làm câu chuyện trở về nhiều lần với cùng một nhân vật. Có thể đọc chúng như những dấu vết nối tiếp nhau."]],
            "Vì sao đáng theo dõi những vật nhỏ trong truyện?", ["Chúng nối các cảnh và giúp ta nhận ra nhân vật.", "Chúng giải thích mọi dị bản giống hệt nhau.", "Chúng chỉ dùng để tả đồ đạc trong nhà."], "Cá bống và chiếc hài đảm nhiệm những việc khác nhau trong truyện. Theo dấu chúng giúp ta thấy mạch kể thay đổi ra sao."],
        "vol3:01": ["Thành Cổ Loa", "Vòng thành giữ được gì?",
            [["Nhìn vòng thành", "Cổ Loa gợi ra một công trình phòng thủ nhiều lớp. Hãy phân biệt địa điểm có thể khảo sát với chi tiết được kể trong truyền thuyết."], ["Theo câu chuyện", "Nỏ thần và bí mật qua khỏi thành đặt lòng tin bên cạnh việc giữ nước."], ["Đọc hai lớp", "Vòng thành thuộc về cảnh quan có thể tìm hiểu. Cách kể về nỏ thần giúp ta nhìn vào ký ức và câu hỏi mà người kể gửi lại."]],
            "Muốn hiểu Cổ Loa, nên đặt hai điều gì cạnh nhau?", ["Dấu tích thành và cách truyền thuyết kể về nó.", "Hai bản đồ có cùng màu nền.", "Chỉ lời kể về nỏ thần."], "Dấu tích và truyền thuyết giải đáp những câu hỏi khác nhau. Đặt cạnh nhau giúp giữ được cả địa điểm lẫn chiều sâu của câu chuyện."],
        "vol3:07": ["Bạch Đằng năm 938", "Đọc câu chuyện theo con nước",
            [["Lòng sông", "Bạch Đằng là một địa điểm cụ thể. Truyện đặt sự thay đổi của dòng nước vào trung tâm."], ["Nước lên rồi rút", "Cùng một khúc sông có thể trông khác hẳn ở hai thời điểm. Đó là lý do trật tự diễn biến của chương quan trọng."], ["Mốc 938", "Nhiều sự kiện mang tên Bạch Đằng. Mốc 938 giữ chương này gắn với Ngô Quyền, thay vì lẫn với những trận đời sau."]],
            "Chi tiết nào chi phối cách đọc diễn biến của chương?", ["Mực nước thay đổi theo thời gian.", "Tên dòng sông chỉ xuất hiện một lần.", "Mọi trận Bạch Đằng diễn ra cùng năm."], "Đọc theo trình tự con nước cho thấy vì sao thời điểm quan trọng trong cách chương kể lại sự kiện."],
        "vol3:14": ["Trần Hưng Đạo", "Từ đồng lòng đến sức bền",
            [["Diên Hồng", "Cảnh hội nghị đặt câu hỏi ai sẽ cùng gánh việc giữ nước."], ["Một cuộc chiến kéo dài", "Chương đi từ lời đồng thuận đến sức bền thực tế của một cuộc kháng chiến."], ["Bạch Đằng 1288", "Mốc cuối gắn với thời Trần. Đặt cạnh chương Ngô Quyền để thấy cùng một dòng sông xuất hiện ở hai thời đại."]],
            "Dấu mốc nào phân biệt chương này với chuyện Ngô Quyền?", ["Bạch Đằng năm 1288.", "Bạch Đằng năm 938.", "Địa danh Bạch Đằng đứng một mình."], "Tên sông giống nhau, nhưng năm và bối cảnh triều đại khác nhau. Con số 1288 giúp đọc đúng chương về thời Trần."],
        "vol3:26": ["Quang Trung", "Tết 1789 trong mạch câu chuyện",
            [["Đổi ngôi, đổi nhịp", "Chương mở ra một thời điểm biến động khi Nguyễn Huệ lên ngôi Quang Trung."], ["Những ngày giáp Tết", "Nhịp kể dồn lại trước và trong kỳ Tết. Đặt các mốc theo thứ tự trước khi đi vào từng chi tiết."], ["Thăng Long", "Cảnh vào Thăng Long khép một đợt biến động. Đọc nó trong mạch thời gian giúp phân biệt sự kiện với chi tiết sinh động của lời kể."]],
            "Cách nào giúp giữ đúng mạch chương?", ["Xếp các sự kiện theo thứ tự quanh Tết 1789.", "Gộp mọi chiến dịch thế kỷ XVIII thành một.", "Bắt đầu bằng việc đoán lời thoại của từng người."], "Niên biểu giúp thấy thay đổi diễn ra trong một quãng thời gian cụ thể. Các chi tiết kể chuyện khi ấy có chỗ để đặt vào."]
    };

    window.WavesDemoAtlasVi = function (key) {
        const story = stories[key];
        if (!story) return null;
        const [name, title, scenes, prompt, answers, feedback] = story;
        const book = key.slice(0, 4);
        const illustration = {
            vol1: '<path d="M231 112h178q-19 70-89 70t-89-70Z" fill="#aa7650"/><path d="M258 190h124M278 93q-28-18-12-46m52 46q-24-20-8-48m53 48q-21-21-10-45" stroke="#9c7759" stroke-width="4" fill="none" stroke-linecap="round"/>',
            vol2: '<circle cx="375" cy="84" r="31" fill="#dcb975"/><path d="m176 187 95-95 43 42 53-67 96 120Z" fill="#537965"/><path d="M199 180q83-39 158-4t106-8" stroke="#82aca1" stroke-width="11" fill="none"/>',
            vol3: '<path d="M184 181v-52h50v-23h52v23h64v-23h53v23h49v52Z" fill="#a6835f"/><path d="M164 185h308M230 195q75 31 190 0" stroke="#557d6e" stroke-width="7" fill="none" stroke-linecap="round"/>'
        }[book];
        const correct = Number(key.slice(-2)) % answers.length;
        const ordered = answers.slice(answers.length - correct).concat(answers.slice(0, answers.length - correct));
        return {
            type: "tradeoff",
            meta: () => ({
                kicker: name,
                title,
                simLabel: "🗺️ Khám phá",
                quizLabel: "💭 Thử suy nghĩ",
                footer: { title: "Atlas tương tác", note: "Đọc cùng bản kể trong ấn bản Vietnamese Waves." },
                quiz: {
                    prompt, plainFeedback: true,
                    options: ordered.map((tag, i) => ({tag, text: "", ok: i === correct, feedback}))
                }
            }),
            compute({idx}) {
                const dots = scenes.map((_, i) => '<circle cx="' + (223 + i * 97) + '" cy="238" r="' + (i === idx ? 11 : 7) + '" fill="' + (i === idx ? '#27594e' : '#b9ac86') + '"/>').join("");
                return {
                    badge: scenes[idx][0], controlTitle: "Chọn một cảnh", pill: (idx + 1) + " / 3",
                    choices: scenes.map(([label]) => ({label})),
                    m1: {label: "Cảnh đang xem", value: scenes[idx][0]},
                    m2: {label: "Đọc cùng", value: name},
                    brief: scenes[idx][1],
                    svg: '<svg class="wia-svg" viewBox="0 0 640 275" role="img" aria-label="Minh họa biểu tượng"><rect width="640" height="275" fill="#f4e9cf"/><rect x="16" y="16" width="608" height="243" rx="14" fill="none" stroke="#baa584"/><circle cx="320" cy="129" r="86" fill="#fdf3d7"/>' + illustration + '<path d="M223 238h194" stroke="#849882" stroke-width="2"/>' + dots + '</svg>'
                };
            }
        };
    };
})();
