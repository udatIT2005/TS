{
  const name: string = "Dat";
  let isMarried: boolean = false;
  const age: number = 20;
  console.log(name.charAt(2));
  //  age.substring(1); Lỗi : substring không phải là
  // phương thức của kiểu number
  const myInfo: {
    fullName: String;
    age: number;
    email: String;
    isMarried: boolean;
  } = {
    fullName: "Ứng Đạt",
    age: 20,
    email: " Datung2811",
    isMarried: false,
  };
}

/**
 * Lỗi tiềm tàng do kiểu dữ liệu trong JS
 */
