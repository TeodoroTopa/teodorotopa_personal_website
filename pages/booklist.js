import React from "react";
import ContainerBlock from "../components/ContainerBlock";
import Booklist from "../components/Booklist";

export default function booklist() {
  return (
    <ContainerBlock
      title="Booklist - Teo Topa"
      description="Books I've recently read and what's next on the to-read pile"
    >
      <Booklist />
    </ContainerBlock>
  );
}
