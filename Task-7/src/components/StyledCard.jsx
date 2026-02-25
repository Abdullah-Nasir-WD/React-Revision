import styled from "styled-components";

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #eee;
`;

const Card = styled.div`
  width: 250px;
  padding: 20px;
  background: white;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
`;

const Button = styled.button`
  padding: 8px 16px;
  background-color: blue;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background-color: darkblue;
  }
`;

function StyledCard() {
  return (
    <Container>
      <Card>
        <h3>Styled Components Card</h3>
        <p>Styled using CSS inside JS.</p>
        <Button>Click Me</Button>
      </Card>
    </Container>
  );
}

export default StyledCard;