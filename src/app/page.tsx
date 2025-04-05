const mockImages = [
  "https://f2yiu0k4z8.ufs.sh/f/tc1MNpHqzOouo0KanJiLP0isShbuGvCmTZge9XUQR3wYA52n",
  "https://f2yiu0k4z8.ufs.sh/f/tc1MNpHqzOouKLdvTrjNbmY56gIJv402GkjqPfEABpaXDitr",
  "https://f2yiu0k4z8.ufs.sh/f/tc1MNpHqzOougyz3KEwHFCclumMAqyOkpwJI07bL94dsQgET",
  "https://f2yiu0k4z8.ufs.sh/f/tc1MNpHqzOoukImRK2cgB2WSUTcVy7FOYHhKt6e8IR3ubP4j",
  "https://f2yiu0k4z8.ufs.sh/f/tc1MNpHqzOouah6zaSXad2OEZYqRhfrQGAMUSlctFo1ukyBL",
  "https://f2yiu0k4z8.ufs.sh/f/tc1MNpHqzOouEdiynjX7qe39VCAFDHKivB1cSfaTG2w8Zgxj",
];

const mockImagesUrl = mockImages.map((url, index) => ({
  id: index + 1,
  url,
}));
export default function HomePage() {
  return (
    <main className="">
      <div className="flex flex-wrap gap-4">
        {[...mockImagesUrl, ...mockImagesUrl, ...mockImagesUrl].map((image) => (
          // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
          <div key={image.id} className="w-48">
            <img src={image.url} alt="" />
          </div>
        ))}
      </div>
    </main>
  );
}
