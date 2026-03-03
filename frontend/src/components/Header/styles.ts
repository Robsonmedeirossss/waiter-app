import { styled } from "styled-components";

export const Container = styled.header`
  background-color: #D73035;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 244px;

    .header-details {

      color: #fff;

      h1 {
        font-size: 32px;
      }

      h2 {
        font-weight: 400;
        margin-top: 8px;
      }
    }
`;

export const Content = styled.div`
  max-width: 1226px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;

`;
