import React from 'react'
import PizzaScroll from '../../components/Scroll/PizzaScroll.jsx'
import PizzaSizes from '../../components/Sizes/PizzaSizes.jsx'
import Menu from '../../components/Menu/Menu.jsx'
import ReviewsOrbit from '../../components/Reviews/ReviewsOrbit.jsx'
export default function HomePage() {
  return (
    <>
    <PizzaScroll />
    <PizzaSizes />
    <Menu />
    <ReviewsOrbit />
    </>
  )
}
