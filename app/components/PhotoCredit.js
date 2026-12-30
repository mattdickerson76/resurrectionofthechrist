import External from './External';

export default function PhotoCredit({ photo }) {
  return (
    <p className="text-sm text-linen/80">
      Photo of Jerusalem by{' '}
      <External
        href={photo.page}
        className="underline underline-offset-2 hover:text-flame"
      >
        {photo.photographer} on Unsplash
      </External>
    </p>
  );
}
