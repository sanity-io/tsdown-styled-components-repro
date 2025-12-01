import { useState } from 'react'
import styled from 'styled-components'

interface MyButtonProps {
  type?: 'primary'
}

const Button = styled.button`
  border-radius: 8px;
  border: 1px solid transparent;
  padding: 0.6em 1.2em;
  font-size: 1em;
  font-weight: 500;
  font-family: inherit;
  background-color: #1a1a1a;
  cursor: pointer;
  transition: border-color 0.25s;

  &:hover {
    border-color: #646cff;
  }
  &:focus,
  &:focus-visible {
    outline: 4px auto -webkit-focus-ring-color;
  }
`

export const MyButton: React.FC<MyButtonProps> = ({ type }) => {
  let [count, setCount] = useState(0)
  return (
    <Button onClick={() => setCount(count + 1)}>
      my button
      <br /> type: {type}
      <br /> count: {count}
    </Button>
  )
}
