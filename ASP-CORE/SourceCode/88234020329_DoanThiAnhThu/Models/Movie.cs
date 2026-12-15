using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using _88234020329_DoanThiAnhThu.Validation;

namespace _88234020329_DoanThiAnhThu.Models;

public class Movie
{
    public int ID { get; set; }

    [Display(Name = "Tiêu đề")]
    [Required(ErrorMessage = "Vui lòng nhập tiêu đề phim")]
    [StringLength(200, MinimumLength = 3, ErrorMessage = "Tiêu đề dài từ 3 đến 200 ký tự")]
    public string Title { get; set; }

    [Display(Name = "Tóm tắt")]
    [StringLength(int.MaxValue, MinimumLength = 3, ErrorMessage = "Tóm tắt cần ít nhất 3 ký tự")]
    public string Summary { get; set; }

    [Display(Name = "Ngày phát hành")]
    [DataType(DataType.Date)]
    [DisplayFormat(DataFormatString = "{0:yyyy-MM-dd}", ApplyFormatInEditMode = true)]
    [CheckDateGreaterThanTodayAttribute(ErrorMessage = "Ngày phát hành phải từ hôm nay trở đi")]
    public DateTime ReleaseDate { get; set; }

    [StringLength(10)]
    [Display(Name = "Thể loại")]
    [GenreAttribute(ErrorMessage = "Vui lòng chọn thể loại có trong danh sách")]
    public string Genre { get; set; }

    [ForeignKey("GenreObj")]
    public int? GenreID { get; set; }

    public virtual Genre GenreObj { get; set; }

    [Display(Name = "Giá")]
    [Range(5000, double.MaxValue, ErrorMessage = "Giá tối thiểu là 5.000 đ")]
    [DisplayFormat(DataFormatString = "{0:0,000}")]
    [Column(TypeName = "decimal(18,2)")]
    public decimal Price { get; set; }

    [Display(Name = "Xếp hạng")]
    [Range(1, 5, ErrorMessage = "Xếp hạng từ 1 đến 5 sao")]
    public double Rated { get; set; }

    public string PicturePath { get; set; }

    [NotMapped]
    [Display(Name = "Hình ảnh")]
    public IFormFile PictureUpload { get; set; }
}
