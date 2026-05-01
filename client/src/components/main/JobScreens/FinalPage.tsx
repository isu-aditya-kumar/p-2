import { TagsInput } from "react-tag-input-component";

function FinalPage({
  categories,
  setCategories,
}: {
  categories: string[];
  setCategories: (categories: string[]) => void;
}) {
  return (
    <>
      <TagsInput
        value={categories}
        onChange={setCategories}
        name="tags"
        placeHolder="enter tags"
        classNames={{
          input: " text-black",
        }}
      />
    </>
  );
}

export default FinalPage;
