import styled from 'styled-components';
import HeroSection from './components/HeroSection';
import {useProductContext } from './context/productcontext';


const About = () => {
 
  const {myName} = useProductContext();

  const data = {
      name:"Thapa Ecommerece",
  }

  return (
    <Wrapper>
            {myName}
            <HeroSection myData={data}/>
    </Wrapper>
  )
}

const Wrapper = styled.section`
     background-color: ${({theme}) => theme.colors.bg};
     height:80vh; 
`;
export default About