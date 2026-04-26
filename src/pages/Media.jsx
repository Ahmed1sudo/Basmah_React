import { useMemo, useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { useAppContext } from '../context/AppContext';

const Media = () => {
  const { content } = useAppContext();
  const page = content.media;
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);

  const mediaItems = useMemo(() => page.galleryItems ?? [], [page.galleryItems]);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') {
      return mediaItems;
    }

    return mediaItems.filter((item) => item.category === activeFilter);
  }, [activeFilter, mediaItems]);

  return (
    <>
      <section className="section section-alt media-gallery-section">
        <div className="container">
          <SectionHeader
            eyebrow={page.eyebrow}
            title={page.galleryTitle}
            description={page.galleryDescription}
            centered
          />

          <div className="media-filter-bar reveal" role="tablist" aria-label={page.galleryTitle}>
            {page.filters.map((filter) => (
              <button
                type="button"
                key={filter.id}
                className={filter.id === activeFilter ? 'active' : ''}
                onClick={() => setActiveFilter(filter.id)}
                role="tab"
                aria-selected={filter.id === activeFilter}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="media-editorial-grid">
            {filteredItems.map((item, index) => (
              <button
                type="button"
                key={item.title}
                className={`media-editorial-card reveal ${index === 0 ? 'is-featured' : ''} ${index === 3 ? 'is-tall' : ''}`}
                onClick={() => setSelectedItem(item)}
                aria-label={`${page.previewLabel}: ${item.title}`}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="media-editorial-content">
                  <p>{item.label}</p>
                  <h3>{item.title}</h3>
                  <span>{item.caption}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedItem ? (
        <div className="media-lightbox" role="dialog" aria-modal="true" aria-label={selectedItem.title}>
          <button type="button" className="media-lightbox-backdrop" onClick={() => setSelectedItem(null)} aria-label={page.closePreview} />
          <article className="media-lightbox-panel">
            <button type="button" className="media-lightbox-close" onClick={() => setSelectedItem(null)}>
              {page.closePreview}
            </button>
            <img src={selectedItem.image} alt={selectedItem.title} />
            <div>
              <p>{selectedItem.label}</p>
              <h2>{selectedItem.title}</h2>
              <span>{selectedItem.caption}</span>
            </div>
          </article>
        </div>
      ) : null}
    </>
  );
};

export default Media;
