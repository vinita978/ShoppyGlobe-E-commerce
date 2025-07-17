1App:

Acts as the main component that sets up routing using React Router.

Maintains global cart state (cartItems) and provides handlers to add, remove, or update item quantity.

Passes required data and functions as props to child components like Header, ProductList, and Cart.

2Header:

Displays navigation links (Home, Product List, Cart).

Shows the cart icon with a real-time count of items in the cart, using props passed from App.

3ProductList:

Uses a custom hook (useProducts) that internally uses useEffect to fetch a list of products from the https://dummyjson.com/products API.

Implements a search functionality.

Maps over the list of products to render individual ProductItem components.

Receives a prop function onAddToCart to allow adding items to the cart.

4ProductItem:

A reusable component responsible for rendering individual product information.

Includes an “Add to Cart” button that triggers the prop function onAddToCart(product) passed from ProductList.

5ProductDetail:

Uses useParams from React Router to extract the product ID from the URL.

Uses useEffect to fetch details of a single product from https://dummyjson.com/products/:id.

Displays detailed info like title, image, price, description, etc.

Implements error handling if the product isn’t found.

6Cart:

Receives cartItems, onRemoveItem, and onQuantityChange as props from App.

Maps over items and renders them using CartItem component.

Allows users to modify quantity or remove items.

7CartItem:

Represents a single item in the cart.

Shows product thumbnail, title, price, and a quantity input field.

Handles real-time updates via prop functions onRemove and onQuantityChange.

8NotFound:

A fallback component rendered when a user navigates to an unknown route.

Here is URL: