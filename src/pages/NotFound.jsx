import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { routePaths } from '../data/content';

const NotFound = () => {
  const { content } = useAppContext();

  return (
    <section className="section not-found">
      <div className="container reveal">
        <h1>{content.notFound.title}</h1>
        <p>{content.notFound.description}</p>
        <Link className="btn btn-primary" to={routePaths.home}>
          {content.notFound.cta}
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
