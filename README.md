- Install Next App:

```cmd
npx create-next-app@latest .
```

- Install Framer Motion:

```cmd
npm i motion
```

- Import `motion` in the client-component or in react app

```js
import { motion } from 'motion/react';
```

- Import `motion` in the server-component

```js
import * as motion from 'motion/react-client';
```

## Transformation animations

- Change shape (`skewX`, `skewY`, `skew`)
- Change size (`scale`, `scaleX`, `scaleY`)
- Change position of the elements (`x`, `y`, `rotateX`, `rotateY`, `rotate`)

## Transitions

- Transitions are the effects that control how animations happen
- Think of them as the "rules" for how an element moves or changes
- Transition Properties:
  - _Duration:_ How long the animation takes
  - _Easing:_ The speed curve of the animation
    - _`easeIn`:_ Start slow & speed up
    - _`easeOut`:_ Start fast & slow down the speed in the end
    - _`easeInOut`:_ Start & end slow but in the middle fixed speed
    - _`linear`:_ normal fixed speed
  - _Delay:_ How long to wait before starting the animation

```js
<motion.div
  className='box'
  initial={{ x: 0 }}
  animate={{ x: 200 }}
  transition={{ delay: 2, duration: 2, easing: 'easeIn' }}
/>
```

## Keyframes

- Keyframes allow us to create more complex animations by specifying multiple points in an animation sequence
- Instead of just animating from one state to another, we can define several intermediate states (frames) to control the animation more precisely
