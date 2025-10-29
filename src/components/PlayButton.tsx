import styled from "styled-components"

const PlayButton = ({ togglePlay }: { togglePlay: () => void }) => {
  return (
    <StyledWrapper>
      <div>
        <input type="checkbox" id="playCheckboxInput" onClick={togglePlay} />
        <label htmlFor="playCheckboxInput" className="toggleSwitch">
          <div className="speaker" aria-hidden>
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Play">
              <path d="M5 3v18l15-9L5 3z" fill="#fff" />
            </svg>
          </div>
          <div className="mute-speaker" aria-hidden>
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pause">
              <rect x="4" y="3" width="6" height="18" rx="1" fill="#fff" />
              <rect x="14" y="3" width="6" height="18" rx="1" fill="#fff" />
            </svg>
          </div>
        </label>
      </div>
    </StyledWrapper>
  )
}

const StyledWrapper = styled.div`
  /* The switch - the box around the speaker*/
  .toggleSwitch {
    width: 30px;
    height: 30px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: rgb(0, 0, 0);
    border-radius: 50%;
    cursor: pointer;
    transition-duration: 0.3s;
    box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.13);
    overflow: hidden;
  }

  /* Hide default HTML checkbox */
  #playCheckboxInput {
    display: none;
  }

  .bell {
    width: 18px;
  }

  .bell path {
    fill: white;
  }

  .speaker {
    width: 50%;
    height: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
    transition-duration: 0.3s;
  }

  .speaker svg {
    width: 18px;
  }

  .mute-speaker {
    position: absolute;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    z-index: 3;
    transition-duration: 0.3s;
  }

  .mute-speaker svg {
    width: 18px;
  }

  #playCheckboxInput:checked + .toggleSwitch .speaker {
    opacity: 0;
    transition-duration: 0.3s;
  }

  #playCheckboxInput:checked + .toggleSwitch .mute-speaker {
    opacity: 1;
    transition-duration: 0.3s;
  }

  #playCheckboxInput:active + .toggleSwitch {
    transform: scale(0.7);
  }

  #playCheckboxInput:hover + .toggleSwitch {
    background-color: rgb(56, 56, 56);
  }
`

export default PlayButton
