import {FiChevronLeft, FiChevronRight} from 'react-icons/fi'

export default function PaginationComponent(props) {
  const {onClickIncrease, onClickDecrease, currentPage, totalPages} = props
  return (
    <div>
      <button
        aria-label="decreaseButton"
        type="button"
        onClick={onClickDecrease}
        data-testid="decreaseCurrentPage"
      >
        <FiChevronLeft />
      </button>
      <div>
        {currentPage} of {totalPages}
      </div>
      <button
        aria-label="increaseButton"
        onClick={onClickIncrease}
        type="button"
        data-testid="increaseCurrentPage"
      >
        <FiChevronRight />
      </button>
    </div>
  )
}
