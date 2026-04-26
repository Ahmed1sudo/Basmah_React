import EventCard from '../components/EventCard';
import PageBanner from '../components/PageBanner';
import { useAppContext } from '../context/AppContext';

const AllBasmahs = () => {
  const { content } = useAppContext();
  const page = content.allBasmahs;

  return (
    <>
      <PageBanner title={page.title} description={page.description} />

      <section className="section">
        <div className="container">
          <div className="card-grid-two">
            {page.cards.map((item) => (
              <EventCard
                key={item.title}
                title={item.title}
                description={item.description}
                image={item.image}
                tag={item.tag}
                path={item.path}
                ctaLabel={content.actions.seeDetails}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AllBasmahs;
