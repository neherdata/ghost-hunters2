import * as React from 'react';
import renderer from 'react-test-renderer';

import { MonoText } from '../StyledText';

it(`renders correctly`, async () => {
  let component;
  await renderer.act(async () => {
    component = renderer.create(<MonoText>Snapshot test!</MonoText>);
  });
  const tree = component.toJSON();

  expect(tree).toMatchSnapshot();

  await renderer.act(async () => {
    component.unmount();
  });
});
