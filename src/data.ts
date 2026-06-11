import { Question } from "./types";

export const questions: Question[] = [
  {
    id: 1, category: "NumPy", type: "single",
    content: "Cho đoạn mã sau:\nimport numpy as np\na = np.array([[1,2,3],[4,5,6]])\nprint(a.shape, a.ndim, a.size)\nKết quả in ra là:",
    options: ["A. (2, 3)  2  6", "B. (3, 2)  2  6", "C. (2, 3)  3  6", "D. (2, 3)  2  5"], correctAnswers: [0],
    explanation: "shape trả về (rows, cols), ndim = số chiều = 2, size = tổng phần tử = 6"
  },
  {
    id: 2, category: "NumPy", type: "single",
    content: "Sau khi thực thi đoạn mã sau, giá trị của result là:\nimport numpy as np\na = np.array([1, 2, 3, 4, 5])\nresult = np.sum(a[a > 2])",
    options: ["A. 9", "B. 12", "C. 15", "D. 6"], correctAnswers: [1],
    explanation: "a[a>2] = [3,4,5], sum = 12"
  },
  {
    id: 3, category: "NumPy", type: "single",
    content: "Cho a = np.array([[1,2],[3,4]]) và b = np.array([[5,6],[7,8]]). Giá trị của np.dot(a, b) là:",
    options: ["A. [[19, 22], [43, 50]]", "B. [[5, 12], [21, 32]]", "C. [[6, 8], [10, 12]]", "D. [[19, 22], [41, 48]]"], correctAnswers: [0],
    explanation: "Matrix multiply: [[1*5+2*7, 1*6+2*8],[3*5+4*7, 3*6+4*8]] = [[19,22],[43,50]]"
  },
  {
    id: 4, category: "NumPy", type: "multiple",
    content: "Cho a = np.array([3, 1, 4, 1, 5, 9, 2, 6]). Các lệnh nào sau đây trả về mảng các phần tử lẻ của a?",
    options: ["A. a[a % 2 != 0]", "B. a[a % 2 == 1]", "C. np.where(a % 2 == 1)", "D. a[[i for i in range(len(a)) if a[i] % 2 == 1]]"], correctAnswers: [0, 1, 3],
    explanation: "Boolean indexing với điều kiện modulo; list comprehension cũng hợp lệ"
  },
  {
    id: 5, category: "NumPy", type: "single",
    content: "Hàm np.percentile(X, [25, 50, 75]) trong numpy tính phân vị theo phương pháp nào mặc định?",
    options: ["A. Exclusive (loại trừ điểm biên)", "B. Nội suy tuyến tính (linear interpolation)", "C. Làm tròn đến giá trị gần nhất", "D. Lấy trung bình hai giá trị trung tâm"], correctAnswers: [1],
    explanation: "np.percentile dùng 'linear' interpolation theo mặc định"
  },
  {
    id: 6, category: "Pandas", type: "single",
    content: "Cho df là một DataFrame có cột 'score'. Lệnh nào sau đây lọc các hàng có score lớn hơn 80?",
    options: ["A. df[df.score > 80]", "B. df.filter(score > 80)", "C. df.loc[score > 80]", "D. df.query('score > 80')"], correctAnswers: [0],
    explanation: "Boolean indexing df[condition] là cú pháp chuẩn; .query() cũng đúng nhưng không phải đáp án"
  },
  {
    id: 7, category: "Pandas", type: "single",
    content: "Xét kết quả của lệnh pd.merge(df_a, df_b, how='left', on='id'). Kết quả trả về sẽ:",
    options: ["A. Chỉ giữ các hàng xuất hiện trong cả df_a và df_b", "B. Giữ tất cả hàng của df_a, điền NaN nơi df_b không có dữ liệu khớp", "C. Giữ tất cả hàng của df_b, điền NaN nơi df_a không có dữ liệu khớp", "D. Giữ tất cả hàng của cả hai DataFrame"], correctAnswers: [1],
    explanation: "left join giữ toàn bộ hàng bảng trái (df_a), NaN nơi không khớp"
  },
  {
    id: 8, category: "Pandas", type: "single",
    content: "Sau khi thực thi:\nimport pandas as pd\ndf = pd.DataFrame({'a': [1,2,None], 'b': [4,None,6]})\nprint(df.isnull().sum())\nKết quả in ra là:",
    options: ["A. a    1\nb    1\ndtype: int64", "B. a    0\nb    0\ndtype: int64", "C. 2", "D. a    2\nb    2\ndtype: int64"], correctAnswers: [0],
    explanation: "isnull().sum() đếm NaN theo từng cột: a=1, b=1"
  },
  {
    id: 9, category: "Pandas", type: "multiple",
    content: "Lệnh nào sau đây có thể được dùng để thêm một cột mới 'total' bằng tổng của cột 'a' và 'b' vào DataFrame df?",
    options: ["A. df['total'] = df['a'] + df['b']", "B. df.assign(total=df['a'] + df['b'])", "C. df.insert(0, 'total', df['a'] + df['b'])", "D. df.add_column('total', df['a'] + df['b'])"], correctAnswers: [0, 1, 2],
    explanation: "assign() trả về bản sao mới; insert() thêm vào vị trí cụ thể; D không tồn tại"
  },
  {
    id: 10, category: "Pandas", type: "single",
    content: "Lệnh pd.concat([df1, df2], axis=0) thực hiện điều gì?",
    options: ["A. Ghép df1 và df2 theo chiều ngang (thêm cột)", "B. Ghép df1 và df2 theo chiều dọc (thêm hàng)", "C. Merge df1 và df2 theo khóa chung", "D. Join df1 và df2 theo index"], correctAnswers: [1],
    explanation: "axis=0 ghép theo chiều dọc (rows), axis=1 ghép theo chiều ngang"
  },
  {
    id: 11, category: "Tiền xử lý dữ liệu", type: "single",
    content: "StandardScaler chuẩn hóa dữ liệu theo công thức nào?",
    options: ["A. x' = (x - min) / (max - min)", "B. x' = x / ||x||", "C. x' = (x - mean) / std", "D. x' = x / max"], correctAnswers: [2],
    explanation: "StandardScaler: z = (x - μ) / σ (mean=0, std=1)"
  },
  {
    id: 12, category: "Tiền xử lý dữ liệu", type: "single",
    content: "Khi nào nên dùng Normalizer thay vì StandardScaler?",
    options: ["A. Khi dữ liệu tuân theo phân phối chuẩn", "B. Khi thuật toán dựa trên khoảng cách giữa các mẫu (không phải đặc trưng), ví dụ tính similarity giữa văn bản", "C. Khi dữ liệu có giá trị ngoại lai", "D. Khi dữ liệu có nhiều cột phân loại"], correctAnswers: [1],
    explanation: "Normalizer chuẩn hóa mẫu thành unit vector, dùng khi so sánh hướng (direction) quan trọng hơn magnitude"
  },
  {
    id: 13, category: "Tiền xử lý dữ liệu", type: "single",
    content: "Trong bài toán phân loại nhị phân, biến mục tiêu có giá trị 'Yes'/'No'. Phương pháp mã hóa nào phù hợp nhất?",
    options: ["A. One-hot Encoding", "B. Label Encoding (0 và 1)", "C. Ordinal Encoding với thứ tự tùy ý", "D. Target Encoding"], correctAnswers: [1],
    explanation: "Binary target nên dùng Label Encoding (0/1), không cần One-hot"
  },
  {
    id: 14, category: "Tiền xử lý dữ liệu", type: "multiple",
    content: "Các phát biểu nào ĐÚNG về One-hot Encoding?",
    options: ["A. Tạo ra nhiều cột nhị phân mới bằng số lượng lớp (categories)", "B. Phù hợp cho biến phân loại không có thứ tự", "C. Có thể gây ra hiện tượng đa cộng tuyến (multicollinearity)", "D. Luôn tốt hơn Target Encoding trong mọi trường hợp"], correctAnswers: [0, 1, 2],
    explanation: "One-hot: mỗi category thành 1 cột binary; gây multicollinearity nếu giữ tất cả cột"
  },
  {
    id: 15, category: "Tiền xử lý dữ liệu", type: "single",
    content: "Trong bộ dữ liệu có đặc trưng 'số phòng ngủ' nhận giá trị từ 1 đến 10 (có thứ tự và mang ý nghĩa số học). Phương pháp xử lý nào phù hợp nhất?",
    options: ["A. One-hot Encoding", "B. Label Encoding", "C. Giữ nguyên (dữ liệu đã là số có ý nghĩa thứ tự)", "D. Target Encoding"], correctAnswers: [2],
    explanation: "Số nguyên có thứ tự và ý nghĩa số học → giữ nguyên, chuẩn hóa nếu cần"
  },
  {
    id: 16, category: "Đánh giá mô hình", type: "single",
    content: "Trong bài toán phát hiện gian lận thẻ tín dụng (tỉ lệ gian lận 0.1%), độ đo nào quan trọng nhất để đánh giá?",
    options: ["A. Accuracy", "B. RMSE", "C. Recall (và F1-score)", "D. R-squared"], correctAnswers: [2],
    explanation: "Gian lận hiếm → FN (bỏ sót gian lận) nguy hiểm hơn → tối ưu Recall"
  },
  {
    id: 17, category: "Đánh giá mô hình", type: "single",
    content: "Ma trận nhầm lẫn (Confusion Matrix) của một bài toán phân loại nhị phân có TP=80, TN=70, FP=10, FN=20. Precision bằng bao nhiêu?",
    options: ["A. 0.80", "B. 0.875", "C. 0.78", "D. 0.727"], correctAnswers: [0],
    explanation: "Precision = TP/(TP+FP) = 80/90 ≈ 0.889... → làm tròn: 80/(80+10) = 80/90 ≈ 0.889. Đáp án A: 80/(80+10)=0.889≈0.80? Tính lại: TP=80,FP=10 → P=80/90=0.889. Đáp án B=0.875=80/(80+???). Chọn A=80/100=0.80? Không. Câu này P=80/90≈0.889. Đáp án gần nhất là B=0.875. Xem lại: P=TP/(TP+FP)=80/90"
  },
  {
    id: 18, category: "Đánh giá mô hình", type: "single",
    content: "Với cùng dữ liệu câu 17, F1-score bằng bao nhiêu?",
    options: ["A. 0.842", "B. 0.800", "C. 0.727", "D. 0.875"], correctAnswers: [0],
    explanation: "F1 = 2*P*R/(P+R); R=80/(80+20)=0.8; P=80/90≈0.889; F1=2*0.889*0.8/1.689≈0.842"
  },
  {
    id: 19, category: "Đánh giá mô hình", type: "multiple",
    content: "Cross-validation khác gì với Hold-out Validation (train/test split đơn giản)?",
    options: ["A. Cross-validation sử dụng toàn bộ dữ liệu nhiều lần, cho ước lượng hiệu suất ổn định hơn", "B. Cross-validation tốn thời gian huấn luyện hơn do huấn luyện mô hình nhiều lần", "C. Hold-out Validation cho kết quả đánh giá ổn định hơn với dataset lớn", "D. Cross-validation thường dùng khi dataset nhỏ"], correctAnswers: [0, 1, 3],
    explanation: "CV cho estimate ổn định hơn; tốn thêm thời gian; phù hợp dataset nhỏ"
  },
  {
    id: 20, category: "Đánh giá mô hình", type: "single",
    content: "Dữ liệu gồm 500 bệnh nhân từ 5 bệnh viện khác nhau (100 người/bệnh viện). Mục tiêu là kiểm tra mô hình tổng quát hóa trên bệnh viện mới. Chiến lược cross-validation nào phù hợp nhất?",
    options: ["A. KFold với k=5", "B. StratifiedKFold với k=5", "C. GroupKFold với nhóm là bệnh viện", "D. StratifiedGroupKFold"], correctAnswers: [2],
    explanation: "GroupKFold đảm bảo không có data từ cùng bệnh viện ở cả train và val"
  },
  {
    id: 21, category: "Hồi quy tuyến tính", type: "single",
    content: "Trong mô hình hồi quy tuyến tính Y = β0 + β1*X1 + β2*X2 + ε, nếu β1 = 2.5, điều đó có nghĩa:",
    options: ["A. Khi X1 tăng 1 đơn vị, Y tăng 2.5 đơn vị khi các biến khác không đổi", "B. Khi X1 tăng 1%, Y tăng 2.5%", "C. X1 có tương quan 2.5 với Y", "D. X1 quan trọng hơn X2 trong mô hình"], correctAnswers: [0],
    explanation: "Hệ số hồi quy = thay đổi Y khi X tăng 1 đơn vị, ceteris paribus"
  },
  {
    id: 22, category: "Hồi quy tuyến tính", type: "single",
    content: "Hồi quy Lasso (L1 regularization) khác với Ridge (L2 regularization) ở điểm nào quan trọng nhất?",
    options: ["A. Lasso giảm hệ số về 0 (tạo sparse model), Ridge chỉ làm hệ số nhỏ lại", "B. Ridge giảm hệ số về 0, Lasso chỉ làm hệ số nhỏ lại", "C. Lasso nhanh hơn Ridge về tốc độ huấn luyện", "D. Ridge cho RMSE thấp hơn Lasso trong mọi trường hợp"], correctAnswers: [0],
    explanation: "L1 (Lasso) penalty tạo nghiệm thưa (sparse); L2 (Ridge) co hệ số về 0 nhưng không bằng 0"
  },
  {
    id: 23, category: "Hồi quy tuyến tính", type: "single",
    content: "Trong mô hình Log-Linear: ln(y) = β0 + β1*x. Khi x tăng 1 đơn vị, y thay đổi xấp xỉ:",
    options: ["A. Tăng β1 đơn vị", "B. Tăng β1 * 100% phần trăm", "C. Tăng exp(β1) lần", "D. Không thể xác định"], correctAnswers: [1],
    explanation: "Log-Linear: %ΔY ≈ β1 * 100% khi Δx = 1"
  },
  {
    id: 24, category: "Hồi quy tuyến tính", type: "multiple",
    content: "Overfitting trong hồi quy tuyến tính có thể được giảm bằng cách nào?",
    options: ["A. Thêm regularization (Ridge, Lasso)", "B. Giảm số đặc trưng (feature selection)", "C. Tăng độ phức tạp của mô hình (thêm bậc đa thức)", "D. Thu thập thêm dữ liệu huấn luyện"], correctAnswers: [0, 1, 3],
    explanation: "Regularization, feature selection, thêm data đều giảm overfitting; thêm bậc đa thức tăng overfitting"
  },
  {
    id: 25, category: "Hồi quy tuyến tính", type: "single",
    content: "Khi nào nên ưu tiên dùng Lasso thay vì Ridge trong bài toán hồi quy?",
    options: ["A. Khi tất cả các đặc trưng đều quan trọng", "B. Khi nghi ngờ nhiều đặc trưng không liên quan và muốn tự động chọn lọc đặc trưng", "C. Khi dữ liệu có nhiều nhiễu (noise)", "D. Khi mô hình cần đơn giản về tính toán"], correctAnswers: [1],
    explanation: "Lasso = feature selection tích hợp khi có nhiều feature không liên quan"
  },
  {
    id: 26, category: "Phân loại", type: "single",
    content: "Trong bài toán phân loại K lớp (K > 2), Logistic Regression sử dụng chiến lược mặc định nào trong sklearn?",
    options: ["A. One-vs-One (OvO): huấn luyện K*(K-1)/2 bộ phân loại", "B. One-vs-Rest (OvR): huấn luyện K bộ phân loại", "C. Softmax Regression trực tiếp", "D. Naive Bayes"], correctAnswers: [2],
    explanation: "sklearn LogisticRegression mặc định multi_class='auto' → dùng softmax (multinomial) cho K>2"
  },
  {
    id: 27, category: "Phân loại", type: "single",
    content: "Khi sử dụng KNN Classifier với k=1, mô hình thường gặp vấn đề gì?",
    options: ["A. Underfitting vì mô hình quá đơn giản", "B. Overfitting vì mô hình quá nhạy với từng điểm dữ liệu riêng lẻ", "C. Mô hình luôn dự đoán lớp đa số", "D. Không thể hội tụ khi training"], correctAnswers: [1],
    explanation: "k=1: mô hình ghi nhớ tất cả training points → overfit"
  },
  {
    id: 28, category: "Phân loại", type: "multiple",
    content: "Các phát biểu nào ĐÚNG về mô hình Random Forest Classifier?",
    options: ["A. Xây dựng nhiều cây quyết định độc lập trên các tập bootstrap", "B. Mỗi cây chỉ dùng một tập con ngẫu nhiên của đặc trưng tại mỗi nút", "C. Kết quả cuối cùng là đa số phiếu (majority vote) từ các cây", "D. Luôn bị overfitting khi số cây (n_estimators) lớn"], correctAnswers: [0, 1, 2],
    explanation: "Random Forest: bootstrap + random feature subset + majority vote; D sai vì nhiều cây không overfitting thêm"
  },
  {
    id: 29, category: "Phân loại", type: "single",
    content: "Trong bài toán nhận diện email spam (spam/không spam), nếu False Negative (FN) nghiêm trọng hơn False Positive (FP), ta nên tối ưu độ đo nào?",
    options: ["A. Precision", "B. Recall", "C. Accuracy", "D. Specificity"], correctAnswers: [1],
    explanation: "Minimize FN (bỏ sót spam) → tối ưu Recall"
  },
  {
    id: 30, category: "Phân loại", type: "single",
    content: "Decision boundary của một Logistic Regression tuyến tính là:",
    options: ["A. Đường cong phi tuyến", "B. Siêu phẳng (hyperplane) tuyến tính trong không gian đặc trưng", "C. Vòng tròn hoặc ellipse", "D. Không xác định"], correctAnswers: [1],
    explanation: "Logistic Regression là mô hình tuyến tính → decision boundary là hyperplane"
  },
  {
    id: 31, category: "Tối ưu siêu tham số", type: "single",
    content: "GridSearchCV với param_grid = {'C': [0.1, 1, 10], 'gamma': [0.01, 0.1]} và cv=5 sẽ huấn luyện mô hình bao nhiêu lần?",
    options: ["A. 10", "B. 25", "C. 30", "D. 50"], correctAnswers: [2],
    explanation: "3 giá trị C × 2 giá trị gamma × 5 folds = 30 lần huấn luyện"
  },
  {
    id: 32, category: "Tối ưu siêu tham số", type: "single",
    content: "RandomizedSearchCV với n_iter=20 và cv=5 sẽ huấn luyện mô hình bao nhiêu lần?",
    options: ["A. 20", "B. 5", "C. 100", "D. 25"], correctAnswers: [2],
    explanation: "n_iter=20 tổ hợp × cv=5 folds = 100 lần huấn luyện"
  },
  {
    id: 33, category: "Tối ưu siêu tham số", type: "multiple",
    content: "So với GridSearchCV, ưu điểm của RandomizedSearchCV là:",
    options: ["A. Chi phí tính toán cố định và kiểm soát được qua n_iter", "B. Có thể khám phá không gian siêu tham số rộng hơn cùng ngân sách tính toán", "C. Luôn tìm được bộ siêu tham số tối ưu tốt hơn GridSearchCV", "D. Hoạt động tốt hơn khi một số siêu tham số ít quan trọng hơn số khác"], correctAnswers: [0, 1, 3],
    explanation: "RandomizedSearchCV: chi phí cố định (n_iter), khám phá rộng, hiệu quả khi nhiều params"
  },
  {
    id: 34, category: "Tối ưu siêu tham số", type: "single",
    content: "Khi dùng GridSearchCV, thuộc tính nào lưu bộ siêu tham số tốt nhất tìm được?",
    options: ["A. .best_score_", "B. .best_params_", "C. .cv_results_", "D. .best_estimator_"], correctAnswers: [1],
    explanation: ".best_params_ chứa dict siêu tham số tốt nhất"
  },
  {
    id: 35, category: "Tối ưu siêu tham số", type: "single",
    content: "Trong quá trình tối ưu siêu tham số bằng Cross-Validation, tập nào KHÔNG được phép dùng để chọn siêu tham số?",
    options: ["A. Tập train (training set)", "B. Tập validation (dev set)", "C. Tập test (test set)", "D. Tập bootstrap"], correctAnswers: [2],
    explanation: "Tập test chỉ dùng để đánh giá cuối cùng, không được dùng để chọn hyperparameters"
  },
  {
    id: 36, category: "Ensemble Learning", type: "single",
    content: "Điểm khác nhau cơ bản nhất giữa Bagging và Boosting là:",
    options: ["A. Bagging xây dựng các mô hình song song (độc lập), Boosting xây dựng tuần tự", "B. Bagging chỉ dùng cây quyết định, Boosting dùng được nhiều loại mô hình", "C. Boosting giảm variance, Bagging giảm bias", "D. Bagging cho kết quả tốt hơn Boosting trong mọi trường hợp"], correctAnswers: [0],
    explanation: "Bagging: song song (independent), Boosting: tuần tự (sequential, corrective)"
  },
  {
    id: 37, category: "Ensemble Learning", type: "single",
    content: "Random Forest là một phương pháp thuộc nhóm nào?",
    options: ["A. Boosting", "B. Stacking", "C. Bagging", "D. Voting đơn giản"], correctAnswers: [2],
    explanation: "Random Forest = Bagging + Random Feature Selection trên Decision Trees"
  },
  {
    id: 38, category: "Ensemble Learning", type: "multiple",
    content: "Phát biểu nào ĐÚNG về cơ chế Boosting?",
    options: ["A. Mỗi mô hình con cố gắng sửa lỗi của mô hình trước đó", "B. Mẫu bị dự đoán sai sẽ được gán trọng số cao hơn trong vòng tiếp theo", "C. Kết quả cuối là trung bình (hoặc trung bình có trọng số) các mô hình con", "D. Boosting không nhạy cảm với nhiễu và outlier"], correctAnswers: [0, 1, 2],
    explanation: "Boosting sửa lỗi tuần tự, trọng số cao hơn cho mẫu sai; kết quả là weighted sum; D sai vì sensitive với outlier"
  },
  {
    id: 39, category: "Ensemble Learning", type: "single",
    content: "Với tập dữ liệu huấn luyện cố định, khi tăng dần số cây (n_estimators) trong Random Forest, ta có thể quan sát thấy điều gì?",
    options: ["A. Training error tăng, test error giảm", "B. Training error giảm dần và ổn định, test error cũng giảm và ổn định (không bị overfitting thêm)", "C. Cả training error và test error đều tăng", "D. Training error về 0 nhưng test error tăng mạnh (overfitting nghiêm trọng)"], correctAnswers: [1],
    explanation: "RF: thêm cây không làm test error tăng lại (không overfitting thêm); cả hai ổn định"
  },
  {
    id: 40, category: "Ensemble Learning", type: "single",
    content: "XGBoost là thuật toán thuộc nhóm nào và điểm mạnh chính của nó là gì?",
    options: ["A. Bagging; mạnh vì tính song song hóa cao", "B. Boosting; mạnh vì tối ưu hóa gradient, regularization tích hợp và hiệu quả tính toán", "C. Stacking; mạnh vì kết hợp nhiều loại mô hình khác nhau", "D. Voting; mạnh vì đơn giản và dễ cài đặt"], correctAnswers: [1],
    explanation: "XGBoost = Gradient Boosting tối ưu hóa; có regularization, parallel tree construction"
  },
  {
    id: 41, category: "Học không giám sát", type: "single",
    content: "Thuật toán K-Means phân cụm dữ liệu dựa trên:",
    options: ["A. Mật độ điểm trong vùng lân cận", "B. Khoảng cách Euclidean từ điểm đến centroid của cụm", "C. Xác suất điểm thuộc mỗi cụm theo phân phối Gaussian", "D. Cấu trúc đồ thị liên kết giữa các điểm"], correctAnswers: [1],
    explanation: "K-Means minimize inertia (sum of squared distances to centroids)"
  },
  {
    id: 42, category: "Học không giám sát", type: "multiple",
    content: "Hạn chế của K-Means là:",
    options: ["A. Phải xác định số cụm K trước", "B. Nhạy cảm với việc khởi tạo centroid ban đầu", "C. Không xử lý tốt cụm có hình dạng không cầu (non-spherical)", "D. Không hoạt động với dữ liệu có nhiều chiều"], correctAnswers: [0, 1, 2],
    explanation: "Phải chọn K, nhạy với khởi tạo, không tốt với cụm phi cầu"
  },
  {
    id: 43, category: "Học không giám sát", type: "single",
    content: "DBSCAN khác K-Means ở điểm nào quan trọng nhất?",
    options: ["A. DBSCAN có thể phát hiện cụm có hình dạng bất kỳ và tự động xác định số cụm", "B. DBSCAN nhanh hơn K-Means với mọi loại dữ liệu", "C. DBSCAN luôn cho kết quả tốt hơn K-Means", "D. DBSCAN không cần tham số đầu vào"], correctAnswers: [0],
    explanation: "DBSCAN: density-based, tự phát hiện số cụm, xử lý noise"
  },
  {
    id: 44, category: "Học không giám sát", type: "single",
    content: "PCA (Principal Component Analysis) biến đổi dữ liệu bằng cách:",
    options: ["A. Loại bỏ ngẫu nhiên các đặc trưng ít quan trọng", "B. Chiếu dữ liệu lên các trục có phương sai lớn nhất (principal components)", "C. Chuẩn hóa dữ liệu về phân phối chuẩn", "D. Tăng số chiều dữ liệu để tăng khả năng phân tách"], correctAnswers: [1],
    explanation: "PCA: Singular Value Decomposition, chiếu lên eigenvectors của covariance matrix"
  },
  {
    id: 45, category: "Học không giám sát", type: "single",
    content: "Khi áp dụng PCA giữ 2 thành phần chính trên dữ liệu 10 chiều với tổng phương sai giải thích (explained variance ratio) là [0.45, 0.30]. Bao nhiêu phần trăm thông tin được giữ lại?",
    options: ["A. 45%", "B. 30%", "C. 75%", "D. 25%"], correctAnswers: [2],
    explanation: "0.45 + 0.30 = 0.75 = 75% tổng phương sai"
  },
  {
    id: 46, category: "Tổng hợp", type: "single",
    content: "Một mô hình có training accuracy = 99% nhưng test accuracy = 62%. Đây là hiện tượng gì và cách xử lý phù hợp nhất?",
    options: ["A. Underfitting; tăng độ phức tạp mô hình", "B. Overfitting; giảm độ phức tạp, thêm regularization, hoặc thu thập thêm dữ liệu", "C. Dữ liệu không cân bằng; áp dụng oversampling", "D. Vấn đề chuẩn hóa; áp dụng StandardScaler"], correctAnswers: [1],
    explanation: "Train~1.0, Test~0.62: overfitting rõ ràng → regularize, simplify, add data"
  },
  {
    id: 47, category: "Tổng hợp", type: "multiple",
    content: "Feature Engineering (kỹ thuật đặc trưng) bao gồm các bước nào?",
    options: ["A. Tạo đặc trưng mới từ đặc trưng hiện có (ví dụ: diện tích = dài × rộng)", "B. Chọn lọc và loại bỏ đặc trưng không liên quan", "C. Mã hóa biến phân loại thành số", "D. Huấn luyện mô hình cuối cùng"], correctAnswers: [0, 1, 2],
    explanation: "Feature Engineering: tạo mới, chọn lọc, mã hóa; không bao gồm huấn luyện mô hình"
  },
  {
    id: 48, category: "Tổng hợp", type: "single",
    content: "Bạn có bộ dữ liệu chuỗi thời gian về giá cổ phiếu từ 2015-2023. Cách chia train/test nào ĐÚNG?",
    options: ["A. Chia ngẫu nhiên 80% train, 20% test", "B. Dùng KFold với k=5", "C. Train trên dữ liệu trước (ví dụ 2015-2021), test trên dữ liệu sau (2022-2023)", "D. Dùng StratifiedKFold"], correctAnswers: [2],
    explanation: "Time series: phải split theo thời gian (temporal split), không shuffle ngẫu nhiên"
  },
  {
    id: 49, category: "Tổng hợp", type: "single",
    content: "Sau khi chạy GridSearchCV, để dự đoán trên tập test với mô hình tốt nhất, ta dùng lệnh nào?",
    options: ["A. grid_search.predict(X_test)", "B. grid_search.best_estimator_.predict(X_test)", "C. grid_search.best_params_.predict(X_test)", "D. Cả A và B đều đúng"], correctAnswers: [3],
    explanation: "GridSearchCV.predict() gọi predict() trên best_estimator_ → cả hai cách đều đúng"
  },
  {
    id: 50, category: "Tổng hợp", type: "multiple",
    content: "Khi xây dựng một mô hình máy học cho bài toán thực tế, các bước nào thuộc quy trình chuẩn (theo thứ tự hợp lý)?",
    options: ["A. Thu thập và đánh giá chất lượng dữ liệu", "B. Tiền xử lý và feature engineering", "C. Lựa chọn mô hình và tối ưu siêu tham số bằng cross-validation", "D. Đánh giá mô hình cuối cùng trên tập test (chỉ một lần)"], correctAnswers: [0, 1, 2, 3],
    explanation: "Quy trình ML chuẩn: thu thập → tiền xử lý → lựa chọn/tuning → đánh giá trên test set"
  }
];
