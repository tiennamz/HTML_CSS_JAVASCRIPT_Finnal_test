let listProducts=[
    {id: 1, name:"Laptop Dell XPS 13", price: 28500000, quantity: 12},
    {id: 2, name:"Chuột Logitech MX Master", price: 1850000, quantity: 34},
    {id: 3, name:"Bàn phím Keychron K2", price: 2200000, quantity: 7},
    {id: 4, name:"Áo thun Basic Uniqlo", price: 390000, quantity: 0},
    {id: 5, name:"Cà phê rang xay 500g", price: 185000, quantity: 58},
]

// khai báo
let tbodyElement=document.getElementById("tbody")
let nameInput=document.getElementById("iName")
let priceInput=document.getElementById("iPrice")
let quantityInput=document.getElementById("iStock")
let smallNameElement=document.getElementById("validName")
let smallPriceElement=document.getElementById("validPrice")
let smallQuantityElement=document.getElementById("validQuantity")
let btnAdd=document.getElementById("btnSubmit")
let btnCancelAdd=document.getElementById("cancel-add")
let btnConfirmUpdate=document.getElementById("confirm-update")
let inputSearchProduct=document.getElementById("searchInput")
let sortOption=document.getElementById("sortSelect")
let deleteDiv=document.getElementById("overlay")
let cancelDelete=document.getElementById("cancel-delete")
let confirmDelete=document.getElementsByClassName("btn-del")[0]
let bodyElement=document.getElementsByTagName("body")

const getData=()=>{
    let data=localStorage.getItem("List products") 
    if(data){
        listProducts=JSON.parse(data)
    }
}
const saveData=()=>{
    localStorage.setItem("List products",JSON.stringify(listProducts))
}

getData()
saveData()

const renderData=()=>{
    tbodyElement.innerHTML=""
    listProducts.forEach((product,index)=>{
        tbodyElement.innerHTML+=`
            <tr id="row-SPJ806NEC">
                <td>${index+1}</td>
                <td class="td-name">${product.name}</td>
                <td class="td-price">${product.price.toLocaleString()} ₫</td>
                <td class="center" style="font-weight: 700">${product.quantity}</td>
                <td>
                  <div class="td-actions">
                    <button onclick="updateProductById(${product.id})" class="btn btn-sm btn-edit">✏ Sửa</button>
                    <button onclick="deleteProductById(${product.id})" class="btn btn-sm btn-del">✕ Xóa</button>
                  </div>
                </td>
              </tr>
        `
    })
}
renderData()

// 1.	Thêm sản phẩm – Create (20 điểm)
// Form thêm mới gồm các trường: Tên sản phẩm, Giá bán, tồn kho.
// Validate bắt buộc (thiếu validate nào trừ điểm tương ứng):
// ●	Tên sản phẩm không được để trống.
// ○	Thông báo lỗi: "Vui lòng nhập tên sản phẩm."
// ●	Tên sản phẩm không được trùng với sản phẩm đã có trong danh sách.
// ○	Thông báo lỗi: "Tên sản phẩm đã tồn tại."
// ●	Giá bán phải là số dương (> 0).
// ○	Thông báo lỗi: "Giá phải là số dương lớn hơn 0."
// ●	Tồn kho phải là số nguyên không âm (≥ 0).
// ○	Thông báo lỗi: "Tồn kho phải là số nguyên lớn hơn hoặc bằng 0."

   const addNrewProduct=()=>{
    let rawName=nameInput.value.trim()
    let rawPrice=+priceInput.value.trim()
    let rawQuantity=+quantityInput.value.trim()

    // ktra ten 
    let isName=true
    // ktra ten trung
    const isExistedName=(name)=>{
        let isExisted=listProducts.some((product)=>{
            return product.name.toLowerCase()==name.toLowerCase()
        })
        return isExisted
    }

    if(rawName==""){
        smallNameElement.innerText="Name of product empty"
        isName=false
    }else if(isExistedName(rawName)){
        smallNameElement.innerText="Name of product existed"
        isName=false
    }

    // ktra gia
    let isPrice=true

    if(!Number.isInteger(rawPrice) || rawPrice<=0){
        smallPriceElement.innerText="The price must be a positive number."
        isPrice=false
    }
    // ktr so luong

    let isQuantity=true
    if(!Number.isInteger(rawQuantity) || rawQuantity<=0){
        smallQuantityElement.innerText="The quantity must be a positive number."
        isQuantity=false
    }
    

    if(isName==true && isPrice==true && isQuantity==true){
        let newProduct={
            id: Date.now(),
            name: rawName,
            price: rawPrice,
            quantity: rawQuantity
        }
        listProducts.push(newProduct)
        saveData()
        renderData()
        smallQuantityElement.innerText=""
        smallPriceElement.innerText=""
        smallNameElement.innerText=""
        nameInput.value=""
        priceInput.value=""
        quantityInput.value=""
        alert("Add product success")
    }

   }



    btnAdd.addEventListener("click",addNrewProduct)
    btnCancelAdd.addEventListener("click",()=>{
        smallQuantityElement.innerText=""
        smallPriceElement.innerText=""
        smallNameElement.innerText=""
        nameInput.value=""
        priceInput.value=""
        quantityInput.value=""
        
   })

// 3.	 Sửa thông tin sản phẩm – Update (20 điểm)
// Khi nhấn nút Sửa:
// ●	Toàn bộ thông tin sản phẩm được điền sẵn vào form (tên, giá, tồn kho).
// ●	Tiêu đề form đổi thành "Chỉnh sửa sản phẩm".
// ●	Nút submit đổi thành "Lưu thay đổi".
// ●	ID của sản phẩm được giữ nguyên, không thay đổi.
// Validate khi "Lưu thay đổi":
// ●	 Áp dụng đầy đủ các validate như chức năng Thêm.
// Xử lý sau khi validate thành công:
// ●	Hiển thị thông báo: "Cập nhật sản phẩm thành công!"
// ●	Cập nhật dữ liệu trong bảng ngay lập tức.
// ●	Cập nhật lại localStorage.
// ●	Reset form về trạng thái Thêm mới sau khi lưu thành công.



//    hàm tìm index
   const findIndexById=(id)=>{
    let index=listProducts.findIndex((el)=>{
        return el.id===id
    })
    
    return index
   }


   let indexSearch=-1
   const updateProductById=(id)=>{
    let index=findIndexById(id)
    
    indexSearch=index

    nameInput.value=listProducts[indexSearch].name
    priceInput.value=listProducts[indexSearch].price
    quantityInput.value=listProducts[indexSearch].quantity
    btnConfirmUpdate.style.display="inline"
    btnAdd.style.display="none"
    nameInput.focus()
   }

   btnConfirmUpdate.addEventListener("click",()=>{
    let rawName=nameInput.value.trim()
    let rawPrice=+priceInput.value.trim()
    let rawQuantity=+quantityInput.value.trim()

    // ktra ten 
    let isName=true
    

    if(rawName==""){
        smallNameElement.innerText="Name of product empty"
        isName=false
    }

    // ktra gia
    let isPrice=true

    if(!Number.isInteger(rawPrice) || rawPrice<=0){
        smallPriceElement.innerText="The price must be a positive number."
        isPrice=false
    }
    // ktr so luong
    let isQuantity=true
    if(rawName==0){
        isQuantity=true
    }
    if(!Number.isInteger(rawQuantity) || rawQuantity<=0){
        smallQuantityElement.innerText="The quantity must be a positive number."
        isQuantity=false
    }   

    
   
    
    if(isName==true && isPrice==true && isQuantity==true){
        listProducts[indexSearch].name=nameInput.value.trim()
        listProducts[indexSearch].price=priceInput.value.trim()
        listProducts[indexSearch].quantity=quantityInput.value.trim()
        smallQuantityElement.innerText=""
        smallPriceElement.innerText=""
        smallNameElement.innerText=""
        nameInput.value=""
        priceInput.value=""
        quantityInput.value=""
        btnConfirmUpdate.style.display="none"
        btnAdd.style.display="inline"
        saveData()
        renderData()
    }
   })


//    4.	Xóa sản phẩm – Delete (15 điểm)
// ●	Khi nhấn nút Xóa, hiển thị hộp thoại xác nhận: "Bạn có chắc muốn xóa sản phẩm không?" (có thể dùng hàm confirm())
// ●	Nếu xác nhận: xóa khỏi danh sách, cập nhật bảng, cập nhật localStorage.
// ●	Nếu hủy: không thực hiện xóa.
// ●	Hiển thị thông báo: "Xóa sản phẩm thành công!" sau khi xóa.
// ●	STT trong bảng được cập nhật lại sau khi xóa. 

const deleteProductById=(id)=>{
    let index=findIndexById(id)
    if(confirm(`Bạn có muốn xóa "${listProducts[index].name}" không`)){
        listProducts.splice(index,1)
        saveData()
        renderData()
        alert("Đã xóa thành công")
    }else{
        alert("Đã hủy xóa")
    }
   
   

}

// 5.	Tìm kiếm sản phẩm (10 điểm) 
// ●	Thanh tìm kiếm nằm ở khu vực toolbar, phía trên bảng danh sách.
// ●	Tìm kiếm real-time: bảng lọc kết quả ngay khi người dùng gõ (không cần nhấn nút).
// ●	Tìm đồng thời theo: tên (không phân biệt hoa/thường).
// ●	Nếu không có kết quả: hiển thị thông báo "Không tìm thấy sản phẩm phù hợp."
// ●	Khi xóa nội dung tìm kiếm: bảng hiển thị lại toàn bộ danh sách.
// ●	Tìm kiếm phải hoạt động kết hợp với phân trang (kết quả tìm kiếm cũng được phân trang).


inputSearchProduct.addEventListener("keyup",()=>{
    let rawSearch=inputSearchProduct.value.trim()
    if(rawSearch===""){
        getData()
    }else{
        listProducts=listProducts.filter((product)=>{
            return product.name.toLowerCase().includes(rawSearch.toLowerCase())
        })
    }
    renderData()
})

// 6.	Sắp xếp sản phẩm(10 điểm)
// ●	 Dropdown Sắp xếp có các lựa chọn:
// ○	Mặc định – giữ thứ tự thêm vào ban đầu.
// ○	Tên A → Z / Tên Z → A.
// ○	Giá tăng dần / Giá giảm dần.
// ○	Sắp xếp hoạt động trên tập dữ liệu đã qua Tìm kiếm và Lọc.
// ○	 Sau khi thay đổi tiêu chí sắp xếp: tự động quay về trang 1.

sortOption.addEventListener("change",()=>{
    if(sortOption.value==""){
        getData()
    }else if(sortOption.value=="name_asc"){
        listProducts=listProducts.toSorted((a,b)=>{
            return a.name.localeCompare(b.name,'vi')
        })
    }else if(sortOption.value=="name_desc"){
        listProducts=listProducts.toSorted((a,b)=>{
            return b.name.localeCompare(a.name,'vi')
        })
    }else if(sortOption.value=="price_asc"){
        listProducts=listProducts.toSorted((a,b)=>{
            return a.price-b.price
        })
    }else if(sortOption.value=="price_desc"){
        listProducts=listProducts.toSorted((a,b)=>{
            return b.price-a.price
        })
    }
    renderData()
})


