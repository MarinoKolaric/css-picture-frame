import React from 'react';
import styled from 'styled-components';
import img from './petra.jpeg';

const Body = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: gray;

  * {
    position: absolute;
    height: 100%;
    width: 100%;
  }
`;

const Container = styled.div`
  position: relative;
  height: 400px;
  width: 400px;
`;

const Img = styled.img`


`;

const Border = styled.div`
  position: absolute;
  height: 100%;
  width: 100%;
  box-sizing: border-box;
  border: 15px #eb311f solid;
  transform: rotate(45deg);
  box-shadow: 0 0 10px #eb311f, inset 0 0 20px #eb311f;
`;

const Blend = styled.div`
  mix-blend-mode: multiply;
 * {
    position: absolute;
    height: 100%;
    width: 100%;
 }
`;

const Grid = styled.div`
  display: grid;
  grid: repeat(2, 1fr) / repeat(2, 1fr);
`;

const Item = styled.div`
  background-color: ${props => props.$isWhite && 'white'};
  position: relative;
`;


function App() {
  return (
    <Body>
      <Container>
        <Img src={img} alt="model" />
        <Border />
        <Grid>
          {/* top left */}
          <Item $isWhite></Item>
          {/* top right */}
          <Item ></Item>
          {/* bottom left */}
          <Item ></Item>
          {/* bottom left */}
          <Item $isWhite></Item>
        </Grid>
        <Blend>
          <Img src={img} alt="model" />
          <Grid>
            {/* top left */}
            <Item ></Item>
            {/* top right */}
            <Item $isWhite></Item>
            {/* bottom left */}
            <Item $isWhite></Item>
            {/* bottom left */}
            <Item></Item>
          </Grid>
        </Blend>
      </Container>
    </Body>
  );
}

export default App;
