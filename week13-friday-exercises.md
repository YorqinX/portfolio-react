# Week 13 (Friday class): React Router practice exercises

## Exercise 1
**What does `<Link to="/profile">` do differently from `<a href="/profile">` in a React SPA?**

`<Link>` uses React Router's history API to update the URL and re-render only the matched component. There is no full page reload and no network request, and React state is preserved.

`<a href>` causes a full browser navigation: a new HTTP request is sent, the entire page (including index.html) is re-fetched and re-parsed, and all React state is lost.

## Exercise 2
**You have a route `/products/:productId/reviews/:reviewId`. Write the `useParams` call to read both parameters.**

```jsx
import { useParams } from 'react-router-dom';

function ReviewDetail() {
  const { productId, reviewId } = useParams();
  // /products/42/reviews/7 → productId="42", reviewId="7"
  return <h2>Review {reviewId} for Product {productId}</h2>;
}
```

`useParams` returns strings. Convert with `Number(productId)` if you need a number.

## Exercise 3
**After a form submission succeeds, redirect to `/success` and prevent going back to the form with the back button.**

```jsx
const navigate = useNavigate();

// After successful submit:
navigate('/success', { replace: true });
```

`replace: true` replaces the current history entry instead of pushing a new one, so pressing Back skips the form page.

## Exercise 4
**What is the purpose of `<Outlet />`, and where does it go?**

`<Outlet />` is a placeholder inside a parent (layout) component that tells React Router where to render the matched child route's element. It goes inside the layout component, for example between a navbar and a footer.
