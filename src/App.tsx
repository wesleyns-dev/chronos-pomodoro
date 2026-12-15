// PascalCase
import { Heading } from './components/Heading';

import './styles/theme.css';
import './styles/global.css';
import { TimerIcon } from 'lucide-react';

export function App() {
  return (
    <>
      <Heading>
        Olá Mundo 1
        <button>
          <TimerIcon/>
        </button>
      </Heading>
      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt porro
        labore pariatur aut fuga amet, magni voluptates? Iure, ipsum, dolor qui
        impedit tempora quaerat ut cum magnam dignissimos, ex maxime.
      </p>
    </>
  );
}
