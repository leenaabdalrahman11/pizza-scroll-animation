import React from 'react'
import PizzaScroll from '../../components/Scroll/PizzaScroll.jsx'
import PizzaSizes from '../../components/Sizes/PizzaSizes.jsx'
import PizzaBuilder from '../../components/PizzaBuilder/PizzaBuilder.jsx'
export default function HomePage() {
  return (
    <>
    <PizzaScroll />
    <PizzaSizes />
    <PizzaBuilder />
    </>
  )
}
