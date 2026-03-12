// returns a fake JWT string for demonstration purposes
export default function fakeJWT() {
  return 'fake-jwt-token-' + Math.random().toString(36).substr(2);
}
