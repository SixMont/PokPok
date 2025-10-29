import styled from "styled-components"
import { useState } from "react"

type DrawerButtonProps = {
  onClick: () => void
  name: string
  side: "left" | "right"
}

const DrawerButton = ({ onClick, name, side }: DrawerButtonProps) => {
  const [isActive, setIsActive] = useState(false)

  const handleClick = () => {
    setIsActive((isActive) => !isActive)
    onClick()
  }

  return (
    <StyledWrapper $side={side}>
      <button
        className={`btn ${isActive ? "active" : ""}`}
        onClick={handleClick}
      >
        <span className="icon">
          <svg viewBox="0 0 80 80" width={25} height={25}>
            <line
              x1="40"
              y1="15"
              x2="40"
              y2="65"
              stroke="#000000"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <line
              x1="15"
              y1="40"
              x2="65"
              y2="40"
              stroke="#000000"
              strokeWidth="10"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <span className="text">{name}</span>
      </button>
    </StyledWrapper>
  )
}

const StyledWrapper = styled.div<{ $side: "left" | "right" }>`
  .btn {
    width: 300px;
    height: 60px;
    border-radius: 5px;
    border: none;
    transition: all 0.5s ease-in-out;
    font-size: 20px;
    font-family: Verdana, Geneva, Tahoma, sans-serif;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    background: white;
    color: black;
    position: relative;
    overflow: hidden;
    border: 1px solid #eee;
    cursor: pointer;
  }

  .btn .icon {
    position: absolute;
    top: 25%;
    ${(props) => (props.$side === "left" ? "left: 21%;" : "right: 21%;")}
    height: 40px;
    width: 70px;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: all 0.5s;
  }

  .btn .text {
    transition: all 0.5s;
    transform: translateY(5px)
      ${(props) =>
        props.$side === "left" ? "translateX(37px)" : "translateX(-37px)"};
  }

  .btn.active .icon {
    width: 440px;
    transform: rotate(45deg);
  }

  .btn.active .text {
    opacity: 0;
  }

  .btn.active {
    border-color: transparent;
    box-shadow: none;
    outline: none;
  }

  .btn:focus {
    outline: none;
  }
`

export default DrawerButton
