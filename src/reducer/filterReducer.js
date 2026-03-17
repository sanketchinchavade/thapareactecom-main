const filterReducer = (state, action) => {
  switch (action.type) {

    case "LOAD_FILTER_PRODUCTS":
      let priceArr = action.payload.map((curElem) => curElem.price);

      // first way
      
     // console.log(Math.max.apply(null, priceArr));

      // second way 
      // let maxPrice = priceArr.reduce(
      //           (initialVal, curVal) => Math.max(initialVal, curVal),0
      //   );
      //console.log(maxPrice);

// Third Way 
    let maxPrice = Math.max(...priceArr);
     //console.log(maxPrice);

      return {
        ...state,
        filter_products: [...action.payload],
        all_products: [...action.payload],
        filters: { ...state.filters, maxPrice, price: maxPrice },
      };

    case "SET_GRID_VIEW":
      return { ...state, grid_view: true };

    case "SET_LIST_VIEW":
      return { ...state, grid_view: false };

    case "GET_SORT_VALUE":
      return { ...state, sorting_value: action.payload };

    case "SORTING_PRODUCTS":
      const { filter_products, sorting_value } = state;
      let tempSortProduct = [...filter_products];

      const sortingProducts = (a, b) => {
        if (sorting_value === "lowest") return a.price - b.price;
        if (sorting_value === "highest") return b.price - a.price;
        if (sorting_value === "a-z") return a.title.localeCompare(b.title);
        if (sorting_value === "z-a") return b.title.localeCompare(a.title);
      };

      return { ...state, filter_products: tempSortProduct.sort(sortingProducts) };

    // 🔹 FIXED: use 'name' instead of 'title'
    case "UPDATE_FILTERS_VALUE":
      const { name, value } = action.payload;
      return { ...state, filters: { ...state.filters, [name]: value } };

    // 🔹 FIXED: category = 'all' shows all products
    case "FILTER_PRODUCTS":
      const { all_products } = state;
      let tempFilterProduct = [...all_products];
      const { text, category, brand, price } = state.filters;

      if (text) {
        tempFilterProduct = tempFilterProduct.filter((curElem) =>
          curElem.title.toLowerCase().startsWith(text.toLowerCase()) // 🔹 case-insensitive
        );
      }

      if (category !== "all") { // 🔹 only filter if not 'all'
        tempFilterProduct = tempFilterProduct.filter(
          (curElem) => curElem.category === category
        );
      }

        if (brand !== "all") { // 🔹 only filter if not 'all'
        tempFilterProduct = tempFilterProduct.filter(
          (curElem) => curElem.brand === brand
        );
      }
        
      if (price === 0) {
              tempFilterProduct = tempFilterProduct.filter(
              (curElem) => curElem.price === price 
            );

      }
      else {
                  tempFilterProduct = tempFilterProduct.filter(
              (curElem) => curElem.price <= price 
            );
      }
       return { ...state, filter_products: tempFilterProduct };

      case "CLEAR_FILTERS":
              return {
                  ...state,
                  filters :{
                        ...state.filters,
                        text: "",
                        category: "all",
                        brand: "all",
                        maxPrice: 0,
                        price: state.filters.maxPrice,
                        minPrice: state.filters.maxPrice,
                  }
              }

     

    default:
      return state;
  }
};

export default filterReducer;
