## Cài đặt và thiết lập TS với Node

- Bước 1 : Cài đặt TS toàn cục
  npm i -g typescript
- Bước 2 : tsc --version : kiểm tra version
- Bước 3 : tsc --init : khởi tạo
- Bước 4 : Cấu hình file tsconfig.json
  - target : phiên bản JS muốn biên dịch
  - module : hệ thống module
  - outDir : thư mục đầu ra sau khi biên dịch
  - rootDir : thư mục gốc chứa file TS
  - strict : bật chế độ kiểm tra nghiêm ngặt
  - esModuleInterop : hỗ trợ tương thích giữa module CommonJS và ES6

* {
  "compilerOptions": {
  "target": "es6",
  "module": "commonjs",
  "outDir": "./dist",
  "rootDir": "./",
  "strict": true,
  "esModuleInterop": true
  }
  }
  // Kiểu cơ bản
  let age : number = 20;
  let numbers : number [] = [1,2,3,4,5]
  // Kiểu Tunple
  let user : [number, string, boolean] = [1, "Dat", false];

  // Kiểu Any tránh sử dụng khi có thể
  let random : any = 10;
  random = " hello";
  // Kiểu void không có giá trị trả về
  function logMessage(messag: string ) : void {
  console.log(message);
  }

#Hàm Genneric
