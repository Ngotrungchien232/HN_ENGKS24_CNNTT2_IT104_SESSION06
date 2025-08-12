// phân biệt giữa Abstract method và method

// đầu tiên khi nói đến abstract method 
// 1. là phương thức được khai báo nhưng không có phần thân ( khong viết code bên trong )
// 2. được khai báo bên abstract class
// 3. bắt buộc các  lớp con phải override ( viết lại khi kế thừa)
// 4. dùng khi bạn muốn lớp con tự đinhgj nghĩa cách làm việc , nhưng vẫn muốn đảm bảo tất cẩ các lớp con đều phải có phương thức này 

// ví dụ minh họa 
abstract class ClassName {
    abstract methodName(): void; // code ở đây haonf toàn không có phần tghân 
}

// tiếp theo là method 
// 1. là phương thức có code ở phần thân 
// 2. có thể nằm trong abstract class hoặc class thường 
// 3. các lớp con có thể kế thừa nguyên hoặc override nếu muopón 
//4. dùng khi bạn muốn cùng câp sẵn cách làm mặc đinh và lớp con có tghể dùng lại được 

//  class ClassName {
//     normaMethod(): void {
//         alert(`test`);
//     }
//  }