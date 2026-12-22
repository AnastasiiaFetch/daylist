# Lantern Catalog

A tiny TypeScript catalog for trying Code Review, Fix and Write Code in Pipeline Studio. All data is fictional. Prices are integer cents and stock is measured in units.

## Run the tests

Use Node.js 24 or newer. The tests rely on the built-in test runner and require no dependencies.

```sh
npm test
```

## Choose an exercise

| Branch | Exercise |
| --- | --- |
| `main` | Start a new feature from a passing baseline. |
| `review/catalog-search` | Review the product search changes against main. |
| `review/price-sort` | Review the price ordering changes against main. |
| `fix/last-item` | Reproduce a stock visibility regression. |
| `fix/cart-quantity` | Reproduce a subtotal regression. |

The two fix branches each have one intentionally failing test. Keep the examples intact by proposing changes on a separate branch.
