import React from 'react'
import Header from '../../components/header/header';
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu';
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay';


const home = () => {
  return (
    <main className='container'>
        <Header />
        <ExploreMenu />
        <FoodDisplay />
    </main>
  )
}

export default home;