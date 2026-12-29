import { NavLink } from 'react-router';
import routes from "../routes";

// Using the component NavLink
// from react router
// just as it's sibling component Link
// it takes care of preventing hard page reloads
// when we navigate (that a pure a element wouldn't)
// but it also (someting Link doesn't do)
// add the css class 'active' to a link matching 
// the current route

export default function Header() {
  return <header>
    <h1>Coola företaget</h1>
    <nav>
      {routes
        .filter(x => x.label)
        .map(({ path, label }) => <NavLink
          key={path}
          to={path}
        >
          {label}
        </NavLink>
        )}
    </nav>
  </header>;
}